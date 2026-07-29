using Casbin;
using Casbin.Model;
using Casbin.Persist;
using Casbin.Persist.Adapter.EFCore;
using Casbin.Persist.Adapter.File;
using CasbinAccessDemo.Controllers;
using CasbinAccessDemo.Data;
using CasbinAccessDemo.Services;
using CasbinAccessDemo.Services.DataAccess;
using CasbinAccessDemo.Services.DataAccess.Strategies;
using Microsoft.EntityFrameworkCore;


var builder = WebApplication.CreateBuilder(args);
builder.Logging.AddConsole();

// Add services to the container.
var accessModel = builder.Configuration["Casbin:UsedAccessModel"] ?? "rbac";
builder.Services.AddControllers().ConfigureApplicationPartManager(manager =>
     {
         manager.FeatureProviders.Add(new ControllerVisibilityManager(accessModel));
     }
   );

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

//casbin
var services = builder.Services;
services.AddDbContext<AppDbContext>(options => options.UseSqlite("Data Source=casbin.db"));

services.AddScoped<IAdapter>(provider =>
{
    var dbContext=provider.GetRequiredService<AppDbContext>();
    return new EFCoreAdapter<string>(dbContext);
});

services.AddScoped<Enforcer>(provider =>
{
    
    var adapterSetting = builder.Configuration["Casbin:Adapter"] ?? "db";

    var modelFile = accessModel switch
    {
        "abac" => "Casbin/ABAC/abacModel.conf",
        _ => "Casbin/RBAC/model.conf" // podrazumevano RBAC
    };
    var model = DefaultModel.CreateFromFile(modelFile);
    
  
    if (adapterSetting == "db")
    {
        var adapter = provider.GetRequiredService<IAdapter>();

        var enforcer = new Enforcer(model, adapter);
        enforcer.LoadPolicy();
        return enforcer;
    }
    else
    {
        var policyFile = accessModel switch
        {
            "abac" => "Casbin/ABAC/AbacPolicy.csv",
            _ => "Casbin/RBAC/Policy.csv"
        };
        var adapter = new FileAdapter(policyFile);
        var enforcer = new Enforcer(model, adapter);
        enforcer.LoadPolicy();
        return enforcer;
    }
    
});


// Data Source strategy
services.AddScoped<DbResultStrategy>();
services.AddScoped<FileResultStrategy>();
services.AddScoped<CasbinStrategyFactory>();

// Services
services.AddScoped<IAuthorizationService, CasbinAuthorizationService>();

//veza sa frontom
builder.Services.AddCors(options =>
{
    var frontendURL = builder.Configuration["Frontend:frontend_url"];
    options.AddPolicy("AllowFrontend",
        policy => policy.WithOrigins(frontendURL).AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    dbContext.Database.Migrate();  // Osigurajnje da su migracije primenjene
}


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}



app.UseCors("AllowFrontend");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
