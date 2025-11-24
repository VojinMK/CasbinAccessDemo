using CasbinAccessDemo.Services.DataAccess.Strategies;

namespace CasbinAccessDemo.Services.DataAccess
{
    public class CasbinStrategyFactory
    {
        private readonly IServiceProvider _serviceProvider;
        private readonly IConfiguration _configuration;

        public CasbinStrategyFactory(IServiceProvider serviceProvider, IConfiguration configuration)
        {
            _serviceProvider = serviceProvider;
            _configuration = configuration;
        }

        public IResultProvider Create()
        {
            var adapterSetting = _configuration["Casbin:Adapter"];
            return adapterSetting switch
            {
                "db" => _serviceProvider.GetRequiredService<DbResultStrategy>(),
                "file" => _serviceProvider.GetRequiredService<FileResultStrategy>(),
                _ => throw new InvalidOperationException("Unknown Casbin adapter setting")
            };
        }
    }
}
