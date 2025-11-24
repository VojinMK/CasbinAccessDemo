namespace CasbinAccessDemo.Models.DTO
{
    public class UserDto
    {
        //Konstruktor sa 2 parametra za RBAC
        public UserDto(string username, string role)
        {
            Username = username;
            Role = role;
        }

        //// Konstruktor sa 3 parametra za ABAC
        public UserDto(string username, string role, bool isRegisteredUser)
        {
          Username = username;
          Role = role;
          IsRegisteredUser = isRegisteredUser;
        }
        public string Username { get; set; }

        public string Role { get; set; }

        public bool IsRegisteredUser { get; set; }
    }
}
