using Casbin.Persist.Adapter.EFCore.Entities;
using CasbinAccessDemo.Data;
using CasbinAccessDemo.Models.DTO;
using Microsoft.EntityFrameworkCore;

namespace CasbinAccessDemo.Services.DataAccess.Strategies
{
    public class DbResultStrategy : IResultProvider
    {
        private readonly AppDbContext _context;

        public DbResultStrategy(AppDbContext context)
        {
            _context = context;
        }

        #region User

        public async Task<List<UserDto>> GetUsersAsync()
        {
            var groupings = await _context.Policies
                .Where(p => p.Type == "g")
                .Select(p => new UserDto(p.Value1,p.Value2,true)
                ).ToListAsync();

            return groupings;
        }

        public async Task<string> DeleteUserAsync(string username)
        {
            string role = string.Empty;

            var groupingPolicies = _context.Set<EFCorePersistPolicy<string>>()
                    .Where(p => p.Type == "g" && p.Value1 == username)
                    .ToList();
            
            foreach (var policy in groupingPolicies)
            {
                role = policy.Value2;
            }
            
            if (groupingPolicies.Any())
            {
                _context.RemoveRange(groupingPolicies);
                await _context.SaveChangesAsync();
            }

            return role;
        }

        public Task<bool> IsUserAsync(string username)
        {
            var groupingPolicies = _context.Set<EFCorePersistPolicy<string>>()
                    .Where(p => p.Type == "g" && p.Value1 == username)
                    .ToList();

            if (!groupingPolicies.Any())
            {
                return Task.FromResult(false);
            }

            return Task.FromResult(true);
        }

        #endregion

        #region Role

        public async Task DeleteRoleAsync(string role)
        {
            var policiesToDeleteG2 = _context.Set<EFCorePersistPolicy<string>>()
                  .Where(p => p.Type == "g2" && p.Value2 == role)
                  .ToList();

            var policiesToDeleteP = _context.Set<EFCorePersistPolicy<string>>()
              .Where(p => p.Type == "p" && p.Value1 == role)
              .ToList();

            var policiesToUpdateG = _context.Set<EFCorePersistPolicy<string>>()
              .Where(p => p.Type == "g" && p.Value2 == role)
              .ToList();

            if (policiesToDeleteG2.Any())
            {
                _context.RemoveRange(policiesToDeleteG2);
            }

            if (policiesToDeleteP.Any())
            {
                _context.RemoveRange(policiesToDeleteP);
            }

            foreach (var policy in policiesToUpdateG)
            {
                policy.Value1 = "none";
            }

            await _context.SaveChangesAsync();
        }

        public Task<string> UpdateUserRoleAsync(string username, string newRole)
        {
            string oldRole = string.Empty;

            var RoleToDelete = _context.Set<EFCorePersistPolicy<string>>()
                            .Where(p => p.Type == "g" && p.Value1 == username)
                            .ToList();

            foreach (var role in RoleToDelete)
            {
                oldRole = role.Value2;
                role.Value2 = newRole;
            }

            _context.SaveChanges();
            return Task.FromResult(oldRole);
        }

        public Task<string> GetUserRoleAsync(string username)
        {
            var role = string.Empty;

            var user = _context.Set<EFCorePersistPolicy<string>>()
                        .Where(p => p.Type == "g" && p.Value1 == username)
                        .ToList();

            foreach (var u in user)
            {
                role = u.Value2;
            };

            return Task.FromResult(role);
        }

        #endregion

        #region Policy

        public async Task<List<PolicyDto>> GetPoliciesAsync()
        {
            var groupings = await _context.Policies
               .Where(p => p.Type == "p")
               .Select(p => new PolicyDto(p.Value1, p.Value2, p.Value3)
               ).ToListAsync();

            return groupings;
        }

        public async Task ClearAllPoliciesAsync()
        {
            var policies = _context.Set<EFCorePersistPolicy<string>>().ToList();
            _context.Policies.RemoveRange(policies);
            await _context.SaveChangesAsync();
        }

        public async Task DeletePolicyAsync(string role, string obj, string action)
        {
            var groupingPolicies = _context.Set<EFCorePersistPolicy<string>>()
                    .Where(p => p.Type == "p" && p.Value1 == role && p.Value2 == obj && p.Value3 == action)
                    .ToList();

            if (groupingPolicies.Any())
            {
                _context.RemoveRange(groupingPolicies);
                await _context.SaveChangesAsync();
            }
        }

        public Task<bool> IsPolicyAsync(string role, string obj, string action)
        {
            var groupingPolicies = _context.Set<EFCorePersistPolicy<string>>()
                .Where(p => p.Type == "p" && p.Value1 == role && p.Value2 == obj && p.Value3 == action)
                .ToList();

            if (!groupingPolicies.Any())
            {
                return Task.FromResult(false);
            }

            return Task.FromResult(true);
        }

        #endregion
        
        public Task<List<string>> GetCasbinRuleAsync()
        {
            List<string> casbinRules = new List<string>();
            var user = _context.Set<EFCorePersistPolicy<string>>()
              .Where(p => p.Type != "")
              .ToList();

            foreach (var u in user)
            {
                string line = string.Join(", ", new[] { u.Type, u.Value1, u.Value2, u.Value3, u.Value4, u.Value5, u.Value6 }
                    .Where(v => !string.IsNullOrEmpty(v)));

                casbinRules.Add(line);
            };

            return Task.FromResult(casbinRules);
        }

    }
}
