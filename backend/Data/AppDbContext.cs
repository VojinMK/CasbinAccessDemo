using Casbin.Persist.Adapter.EFCore;
using Casbin.Persist.Adapter.EFCore.Entities;
using Microsoft.EntityFrameworkCore;

namespace CasbinAccessDemo.Data
{
    public class AppDbContext : CasbinDbContext<string>, IEquatable<AppDbContext>
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }


        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<EFCorePersistPolicy<string>>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Id).ValueGeneratedOnAdd();

            });
        }

        public bool Equals(AppDbContext? other) => ReferenceEquals(this, other);

        public override bool Equals(object? obj) => Equals(obj as AppDbContext);

        public override int GetHashCode() => base.GetHashCode();
    }
}