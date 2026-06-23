using System.Web;
using System.Web.Optimization;

namespace vishwasApp
{
    public class BundleConfig
    {
        // For more information on bundling, visit https://go.microsoft.com/fwlink/?LinkId=301862
        public static void RegisterBundles(BundleCollection bundles)
        {
          

            bundles.Add(new ScriptBundle("~/Content/js").Include(
                       "~/Content/js/bootstrap.min.js",
                      "~/Content/js/4dtechno.js"));

            bundles.Add(new StyleBundle("~/Content/css").Include(
                        "~/Content/css/line-awesome.min.css",
                         "~/Content/css/4dtechno.css"));
        }
    }
}
