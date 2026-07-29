using Casbin;
using Casbin.Persist;
using CasbinAccessDemo.Models.DTO;
using CasbinAccessDemo.Services.DataAccess;
using CasbinAccessDemo.Services.DataAccess.Strategies;

namespace CasbinAccessDemo.Services
{
    public class CasbinAuthorizationService : IAuthorizationService
    {
        private readonly Enforcer _enforcer;
        
        private readonly CasbinStrategyFactory _strategyFactory;

        private readonly IResultProvider _dataProvider;

        public CasbinAuthorizationService(Enforcer enforcer, CasbinStrategyFactory strategyFactory)
        {
            _enforcer = enforcer;
            _strategyFactory = strategyFactory;

            _dataProvider = _strategyFactory.Create();
        }

        public Task<bool> EnforceAsync(string subject, string obj, string act)
        {
            return Task.FromResult(_enforcer.Enforce(subject, obj, act));
        }

        public Task<bool> EnforceAsyncAbac(UserDto subject, string obj, string act)
        {
            var e = _enforcer.Enforce(subject, obj, act);
            return Task.FromResult(e);
        }
        
        public async Task CreateRoleAsync(string role)
        {
            await _enforcer.AddNamedGroupingPolicyAsync("g2", string.Empty, role);
            await _enforcer.SavePolicyAsync();
        }

        public async Task AssignRoleAsync(string username, string role)
        {
            await _enforcer.AddGroupingPolicyAsync(username, role);
            await _enforcer.SavePolicyAsync();
        }

        public async Task AddPermissionAsync(string role, string obj, string act)
        {
            await _enforcer.AddPolicyAsync(role, obj, act);
            await _enforcer.SavePolicyAsync();
        }

        public async Task ClearAllPoliciesAsync()
        {
            await _dataProvider.ClearAllPoliciesAsync();
            _enforcer.ClearPolicy();
            await _enforcer.SavePolicyAsync();
        }

        public async Task DeleteUserAsync(string username)
        {
            var result = await _dataProvider.DeleteUserAsync(username);
            await _enforcer.RemoveGroupingPolicyAsync(username,result);
            await _enforcer.SavePolicyAsync();
        }

        public async Task DeletePolicyAsync(string role, string obj, string act)
        {
            await _dataProvider.DeletePolicyAsync(role, obj, act);
            await _enforcer.RemovePolicyAsync(role, obj, act);
            await _enforcer.SavePolicyAsync();
        }

        public async Task<bool> IsPolicyAsync(string role, string obj, string act)
        {
            bool result = await _dataProvider.IsPolicyAsync(role, obj, act);
            return result;
        }

        public async Task<bool> IsUserAsync(string username)
        {
            bool result = await _dataProvider.IsUserAsync(username);
            return result;
        }

        public List<string> GetAllRoles()
        {
            IEnumerable<string> allRoles = new List<string>();
            List<string> roles = new List<string>();
        
            allRoles = _enforcer.GetAllNamedRoles("g2");
            foreach (var role in allRoles)
            {
                roles.Add(role);
            }

            return roles;
        }

        public async Task DeleteRoleAsync(string role)
        {
            await _dataProvider.DeleteRoleAsync(role);

            var list = _enforcer.GetFilteredNamedGroupingPolicy("g", 1, role).SelectMany(x => x).ToList();
            var roles = GetAllRoles();
            
            List<string> users = list
              .Where(x => !roles.Contains(x))
              .ToList();

            await _enforcer.RemoveFilteredNamedGroupingPolicyAsync("g", 1, role);
            
            foreach (var user in users)
            {
                _enforcer.AddGroupingPolicy(user, "none");
            }

            await _enforcer.RemoveNamedGroupingPolicyAsync("g2", string.Empty, role);
            await _enforcer.RemoveFilteredNamedPolicyAsync("p", 0, role);
            await _enforcer.SavePolicyAsync();
        }

        public async Task UpdateUserRoleAsync(string username, string newRole)
        {
            var result = await _dataProvider.UpdateUserRoleAsync(username, newRole);

            await _enforcer.RemoveGroupingPolicyAsync(username,result);
            await _enforcer.AddGroupingPolicyAsync(username,newRole);
            await _enforcer.SavePolicyAsync();
        }

        public async Task<string> GetUserRoleAsync(string username)
        {
            string role = await _dataProvider.GetUserRoleAsync(username);

            if (role.Equals(string.Empty))
            {
                return null;
            }

            return role;
        }

        public async Task<List<string>> GetCasbinRuleAsync()
        {
            return await _dataProvider.GetCasbinRuleAsync();
        }

    }
}

