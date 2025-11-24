using Microsoft.AspNetCore.Mvc.ApplicationParts;
using Microsoft.AspNetCore.Mvc.Controllers;
using Microsoft.VisualBasic;

namespace CasbinAccessDemo.Controllers
{
    public class ControllerVisibilityManager : IApplicationFeatureProvider<ControllerFeature>
    {
        private readonly  string accessModel;

        public ControllerVisibilityManager( string accessModel)
        {
            this.accessModel = accessModel;
        }

        public void PopulateFeature(IEnumerable<ApplicationPart> parts, ControllerFeature feature)
        {
            var filtered = feature.Controllers
     .Where(c =>
         c.Name == "AccessController" ||
         (accessModel == "abac" && c.Name == "AbacController") ||
         (accessModel != "abac" && c.Name != "AbacController")
     )
     .ToList();
            feature.Controllers.Clear();
            filtered.ForEach(c=> feature.Controllers.Add(c));
                
        }
    }
}
