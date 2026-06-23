using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using vishwasApp.Models;
using static vishwasApp.Models.common;

namespace vishwasApp.Controllers
{
    public class blogController : Controller
    {
        // GET: blog
        //public ActionResult Index()
        //{
        //    Blog();
        //    return View();

        //}

        public ActionResult Index(int page = 1)
        {
            int pageSize = 18;

            string returnStr = "";
            returnStr = common.GetApiBlogData("30days");

            BlogResponse data = JsonConvert.DeserializeObject<BlogResponse>(returnStr);

            // ALL BLOGS
            var allBlogs = data.blogs.ToList();

            // TOTAL BLOG COUNT
            int totalBlogs = allBlogs.Count();

            // TOTAL PAGES
            int totalPages = (int)Math.Ceiling((double)totalBlogs / pageSize);

            // PAGING
            var pagedBlogs = allBlogs
                             .Skip((page - 1) * pageSize)
                             .Take(pageSize)
                             .ToList();

            // SEND TO VIEW
            ViewBag.CurrentPage = page;
            ViewBag.TotalPages = totalPages;

             
            return View(pagedBlogs);
        }
    }
}