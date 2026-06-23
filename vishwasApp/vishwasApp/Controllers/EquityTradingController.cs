using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using vishwasApp.Models;

namespace vishwasApp.Controllers
{
    public class EquityTradingController : Controller
    {
        // GET: EquityTrading
        public ActionResult Index()
        {
            return View();
        }

        [HttpPost]
        public JsonResult SaveContact(ContactFormModel model)
        {
            try
            {
                string name = model.FullName;
                string email = model.Email;
                string mobile = model.Mobile;
                string Interest = model.Interest;
               string query = model.Query;

                string body = "<h3>New Equity Query  Received</h3>" +
                                 "<b>Name:</b> " + name + "<br/>" +
                                 "<b>Email:</b> " + email + "<br/>" +
                                 "<b>Mobile:</b> " + mobile + "<br/>" +
                                  "<b>Interest:</b> " + Interest + "<br/>" +
                                    "<b>Query:</b> " + query;
                string Subject = "New Equity Form Submission Page Equity Form";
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
            catch
            {
                return Json(new { success = false });
            }
        }


        public class ContactFormModel
        {
            public string FullName { get; set; }

            public string Mobile { get; set; }

            public string Email { get; set; }

            public string Interest { get; set; }

            public string Query { get; set; }
        }
    }
}