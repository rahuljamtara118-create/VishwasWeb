using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using vishwasApp.Models;

namespace vishwasApp.Controllers
{
    public class contactController : Controller
    {
        // GET: contact
        public ActionResult Index()
        {
            return View();
        }
        [HttpPost]

        public JsonResult SaveInquiry(InquiryModel model)
        {
            string name = model.FullName;
            string email = model.Email;
            string mobile = model.Mobile;
            string address = model.Address;
            string subject = model.Subject;
            string query = model.Message;

            string body = "<h3>New Query Received</h3>" +
                             "<b>Name:</b> " + name + "<br/>" +
                             "<b>Email:</b> " + email + "<br/>" +
                             "<b>Mobile:</b> " + mobile + "<br/>" +
                              "<b>Address:</b> " + address + "<br/>" +
                               "<b>Subject:</b> " + subject + "<br/>" +
                             "<b>Query:</b> " + query;
            string Subject = "New Contact Form Submission Page Contact Form";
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
            public string Email { get; set; }
            public string Mobile { get; set; }
            public string Address { get; set; }
            public string Subject { get; set; }
            public string Message { get; set; }
        }
    }
}