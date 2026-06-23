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
            GetBlogData();
            return View();
        }


        public void GetBlogData()
        {




            string returnStr = "";
            string dlyBlog = "";
            returnStr = common.GetApiBlogData("7days");
            string json = returnStr; // your JSON string

            BlogResponse data = JsonConvert.DeserializeObject<BlogResponse>(json);

            int i = 0;
            if (data.success)
            {
                foreach (var blog in data.blogs)
                {
                    //string heading = blog.heading;
                    //string summary = blog.summary;
                    //string url = blog.posturl;
                    //DateTime date = blog.postdate;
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
            ViewBag.blog = dlyBlog;
            //  dic = Newtonsoft.Json.JsonConvert.DeserializeObject<Dictionary<string, string>>(returnStr);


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