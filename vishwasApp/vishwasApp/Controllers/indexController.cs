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
    public class indexController : Controller
    {
        // GET: index
        public ActionResult Index()
        {
            // The blog feed now loads asynchronously via /index/BlogFeed, so the
            // homepage is no longer blocked by the slow external blog API.
            return View();
        }

        // Async, server-cached blog feed. The homepage fetches this after load,
        // injects the slides, then initialises the Swiper carousel.
        // Cached for 10 minutes so only the first visitor pays the slow API call.
        [OutputCache(Duration = 600, VaryByParam = "none")]
        public ActionResult BlogFeed()
        {
            return Content(BuildBlogHtml(), "text/html");
        }

        private string BuildBlogHtml()
        {
            string dlyBlog = "";
            string returnStr = common.GetApiBlogData("7days");

            BlogResponse data = JsonConvert.DeserializeObject<BlogResponse>(returnStr);

            int i = 0;
            if (data != null && data.success && data.blogs != null)
            {
                foreach (var blog in data.blogs)
                {
                    if (i < 10)
                    {
                        dlyBlog += "<div class='swiper-slide'>  <div class='modern-blog-card'> <div class='blog-image'> <img src = '" + blog.thumbnail + "' alt='blog'> <div class='blog-overlay'>  <span class='blog-tag'>" + blog.summary + "</span> </div> </div> <div class='blog-content'>  <div class='blog-date'>  <i class='far fa-calendar-alt'></i> " + blog.postdate + " </div>  <h3>" + blog.heading + "</h3>  <p>" + blog.summary + "  </p>  <a href = 'javascript:void(0);'  class='read-btn open-blog'   data-url='" + blog.posturl + "'>    Read More   <i class='fas fa-arrow-right'></i></a> </div> </div> </div>";
                    }
                    else
                    {
                        i = 200;
                    }
                    i++;
                }
            }
            return dlyBlog;
        }

        public JsonResult SaveInquiry(InquiryModel model)
        {
            string name = model.FullName;
       

            string mobile = model.Mobile;
            string address = model.Interest;
         


            string body = "<h3>New Query Received</h3>" +
                             "<b>Name:</b> " + name + "<br/>" +
                           

                             "<b>Mobile:</b> " + mobile + "<br/>" +
                              "<b>Intrest:</b> " + address + "<br/>" ;
            string Subject = "New   Submission Page Popup Form";
            bool estatus = common.SendEmail(body, Subject);
            if (estatus == true)
            {
                return Json(new
                {
                    success = true
                });

            }
            else
            {
                return Json(new
                {
                    success = false
                });
            }



        }

        public class InquiryModel
        {
            public string FullName { get; set; }
          

            public string Mobile { get; set; }
            public string Interest { get; set; }
      

        }

    }
}