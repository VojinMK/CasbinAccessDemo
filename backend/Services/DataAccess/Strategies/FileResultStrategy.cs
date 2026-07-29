using Casbin.Rbac;
using CasbinAccessDemo.Models.DTO;

namespace CasbinAccessDemo.Services.DataAccess.Strategies
{
    public class FileResultStrategy : IResultProvider
    {
        private string _filePath = "Casbin/RBAC/Policy.csv";

        #region User

        public async Task<List<UserDto>> GetUsersAsync()
        {
            var lines = await File.ReadAllLinesAsync(_filePath);
            var result = new List<UserDto>();

            foreach (var line in lines)
            {
                var parts = line.Split(',');

                if (parts.Length >= 3 && parts[0].Trim() == "g")
                {
                    var user = parts[1].Trim();
                    var role = parts[2].Trim();
                    result.Add(new UserDto(user, role,true));
                  
                }
            }

            return result;
        }

        public async Task<string> DeleteUserAsync(string username)
        {
            string role = string.Empty;

            var lines = await File.ReadAllLinesAsync(_filePath);
            
            var filtered = lines
                .Where(line => !line.StartsWith($"g,{username},"))
                .ToArray();
            
            var forRole = lines
               .Where(line => line.Contains($"g, {username},"))
               .ToList();
            
            foreach (var r in forRole)
            {
                var l = r.Split(", ");
                role = l[2];
            }
            
            await File.WriteAllLinesAsync(_filePath, filtered);

            return role;
        }

        public async Task<bool> IsUserAsync(string username)
        {
            var lines = await File.ReadAllLinesAsync(_filePath);

            var matchingLines = lines
                .Where(line => line.StartsWith($"g, {username}"))
                .ToList();

            if (!matchingLines.Any())
            {
                return false;
            }

            return true;
        }

        #endregion

        #region Role

        public async Task DeleteRoleAsync(string role)
        {
            var lines = await File.ReadAllLinesAsync(_filePath);

            var filtered = lines
              .Select(line => {
                  var fields = line.Split(',');

                  if (line.StartsWith("g2") && fields.Length > 2 && string.IsNullOrWhiteSpace(fields[1]) && fields[2] == role)
                      return null;

                  if (line.StartsWith("g,") && fields.Length > 2 && fields[2] == role)
                  {
                      fields[2] = "none";
                      return string.Join(",", fields);
                  }

                  if (line.StartsWith("p") && fields.Length > 1 && fields[1] == role)
                      return null;

                  return line;
              })
              .Where(line => line != null)
              .ToArray();

            await File.WriteAllLinesAsync(_filePath, filtered);
        }

        public async Task<string> UpdateUserRoleAsync(string username, string newRole)
        {
            string oldRole = string.Empty;

            var lines = await File.ReadAllLinesAsync(_filePath);

            var filtered = lines
               .Where(line => !line.Contains($"g, {username},"))
               .ToList();

            var forRole = lines
               .Where(line => line.Contains($"g, {username},"))
               .ToList();

            foreach (var r in forRole)
            {
                var l = r.Split(", ");
                oldRole = l[2];
            }

            var line = $"g, {username}, {newRole}";

            string combined = filtered + line;
            await File.WriteAllLinesAsync(_filePath, new[] { combined });

            return oldRole;
        }

        public async Task<string> GetUserRoleAsync(string username)
        {
            var role = string.Empty;

            var lines = await File.ReadAllLinesAsync(_filePath);

            var filtered = lines
               .Where(line => line.Contains($"g, {username},"))
               .ToList();

            foreach (var filter in filtered)
            {
                var line = filter.Split(", ");
                role = line[2];
            }

            return role;
        }

        #endregion

        #region Policy

        public async Task<List<PolicyDto>> GetPoliciesAsync()
        {
            var lines = await File.ReadAllLinesAsync(_filePath);
            var result = new List<PolicyDto>();

            foreach (var line in lines)
            {
                var parts = line.Split(',');

                if (parts.Length >= 3 && parts[0].Trim() == "p")
                {
                    var role = parts[1].Trim();
                    var obj = parts[2].Trim();
                    var action = parts[3].Trim();

                    result.Add(new PolicyDto(role, obj, action));
                }
            }

            return result;
        }

        public async Task ClearAllPoliciesAsync()
        {
            await File.WriteAllTextAsync(_filePath, string.Empty);
        }

        public async Task DeletePolicyAsync(string role, string obj, string action)
        {
            var lines = await File.ReadAllLinesAsync(_filePath);
            var filtered = lines
                .Where(line => !line.StartsWith($"p,{role},{obj},{action}"))
                .ToArray();

            await File.WriteAllLinesAsync(_filePath, filtered);
        }

        public async Task<bool> IsPolicyAsync(string role, string obj, string action)
        {
            var lines = await File.ReadAllLinesAsync(_filePath);

            var matchingLines = lines
                .Where(line => line.StartsWith($"p, {role}, {obj}, {action}"))
                .ToList();

            if (!matchingLines.Any())
            {
                return false;
            }

            return true;
        }

        #endregion

        public async Task<List<string>> GetCasbinRuleAsync()
        {
            var lines = await File.ReadAllLinesAsync(_filePath);

            var filtered = lines.ToList();

            return filtered;
        }

    }
}
