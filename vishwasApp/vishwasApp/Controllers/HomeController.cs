using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace vishwasApp.Controllers
{
    // Leftover default scaffolding. The real site lives in the index/about/contact
    // controllers, so permanently redirect these away from the "My ASP.NET Application"
    // template pages (kept as redirects in case any old link/bookmark points here).
    public class HomeController : Controller
    {
        public ActionResult Index()
        {
            return RedirectPermanent("/index");
        }

        public ActionResult About()
        {
            return RedirectPermanent("/about");
        }

        public ActionResult Contact()
        {
            return RedirectPermanent("/contact");
        }
    }
}