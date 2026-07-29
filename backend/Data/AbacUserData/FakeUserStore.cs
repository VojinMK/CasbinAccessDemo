using CasbinAccessDemo.Models.DTO;

namespace CasbinAccessDemo.Data.AbacUserData
{
    public class FakeUserStore
    {
        public static List<UserDto> Users = new()
        {
            new UserDto("vojin","admin",true)
            ,
            new UserDto("bob","user",true)
            ,
            new UserDto("marc","none",false)
            ,
            new UserDto("admin","admin",true)
        };
        public static UserDto GetUser(string username)
        {
            return Users.FirstOrDefault(u => u.Username == username);
        }
    }
}
