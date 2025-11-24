
namespace CasbinAccessDemo.Models.DTO
{
    public class PolicyDto
    {
        public PolicyDto(string role, string obj, string action)
        {
            Role = role;
            Object = obj;
            Action = action;
        }

        public string Role { get; set; }

        public string Object { get; set; }

        public string Action { get; set; }
    }
}
