using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Mail;
using System.Web;

namespace vishwasApp.Models
{
    public class common
    {
        public static string GetApiBlogById(string ttype)
        {


            // =================== CALL VISHWAS API ===================
            ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
            //https://api.vishwasfincap.com/get_blogs?from_date=2026-02-01&to_date=2026-02-15
            string baseurl = "";


            //"https://api.vishwasfincap.com/get_blogs";
            string apiUrl = "https://api.vishwasfincap.com/get_blogs?blog_id=" + ttype;

            HttpWebRequest request = (HttpWebRequest)WebRequest.Create(apiUrl);
            request.Method = "GET";
            request.ContentType = "application/json";
            request.Headers.Add("Authorization",
                "Basic dmlzaHdhc191c2VyOlBQUFAkJEAzMlNTVzByZEAzMjE=");

            string apiResponse = "";

            using (HttpWebResponse response = (HttpWebResponse)request.GetResponse())
            {
                using (StreamReader reader = new StreamReader(response.GetResponseStream()))
                {
                    apiResponse = reader.ReadToEnd();
                }
            }




            return apiResponse;
        }
        public static string GetApiBlogData(string ttype)
        {


            // =================== CALL VISHWAS API ===================
            ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
            //https://api.vishwasfincap.com/get_blogs?from_date=2026-02-01&to_date=2026-02-15
            string baseurl = "";
            string sdate = "";
            string edate = "";
            if (ttype == "Today")
            {
                edate = DateTime.Today.ToString("yyyy-MM-dd");
                baseurl = "https://api.vishwasfincap.com/get_blogs?from_date=" + edate + "";
            }

            if (ttype == "7days")
            {
                sdate = DateTime.Today.AddDays(-7).ToString("yyyy-MM-dd");
                edate = DateTime.Today.ToString("yyyy-MM-dd");
                baseurl = "https://api.vishwasfincap.com/get_blogs?from_date=" + sdate + "&to_date=" + edate + "";
            }
            if (ttype == "30days")
            {
                sdate = DateTime.Today.AddDays(-30).ToString("yyyy-MM-dd");
                edate = DateTime.Today.ToString("yyyy-MM-dd");
                baseurl = "https://api.vishwasfincap.com/get_blogs?from_date=" + sdate + "&to_date=" + edate + "";
            }

            if (ttype == "180days")
            {
                sdate = DateTime.Today.AddDays(-180).ToString("yyyy-MM-dd");
                edate = DateTime.Today.ToString("yyyy-MM-dd");
                baseurl = "https://api.vishwasfincap.com/get_blogs?from_date=" + sdate + "&to_date=" + edate + "";
            }

            //"https://api.vishwasfincap.com/get_blogs";
            string apiUrl = baseurl;

            HttpWebRequest request = (HttpWebRequest)WebRequest.Create(apiUrl);
            request.Method = "GET";
            request.ContentType = "application/json";
            request.Headers.Add("Authorization",
                "Basic dmlzaHdhc191c2VyOlBQUFAkJEAzMlNTVzByZEAzMjE=");

            string apiResponse = "";

            using (HttpWebResponse response = (HttpWebResponse)request.GetResponse())
            {
                using (StreamReader reader = new StreamReader(response.GetResponseStream()))
                {
                    apiResponse = reader.ReadToEnd();
                }
            }




            return apiResponse;
        }

        public class Blog1Response
        {
            public bool success { get; set; }
            public int count { get; set; }
            public List<BlogItem> blog { get; set; }
        }

        public class BlogResponse
        {
            public bool success { get; set; }
            public int count { get; set; }
            public List<BlogItem> blogs { get; set; }

        }

        public class BlogItem
        {
            public string heading { get; set; }
            public string summary { get; set; }
            public string posturl { get; set; }
            public string blog_id { get; set; }
            public string thumbnail { get; set; }

            public DateTime postdate { get; set; }
        }


        public class BlogNResponse
        {
            public bool success { get; set; }
            public Blog blog { get; set; }
        }

        public class Blog
        {
            public string blog_id { get; set; }
            public string heading { get; set; }
            public string summary { get; set; }
            public string posturl { get; set; }
            public DateTime postdate { get; set; }
            public string thumbnail { get; set; }
        }

        public static Boolean SendEmail(string MsgBody, String Subject)
        {



            bool estatus = Sendemail("vibhanshu@vishwasfincap.com", Subject, MsgBody);
           //  bool estatus = Sendemail("rahul.jamtara118@gmail.com", Subject, MsgBody);


            return estatus;
        }

        public static Boolean Sendemail(string MailTo, string subject, string msg)
        {
            try
            {
                string E_PORT = "587";
                string E_HOST = "smtp.zoho.com";
                string E_PWD = "Vish#5^*^Wq0!1";
                string E_USER = "noreply@vishwasonline.com";
                string E_SSL = "1";
                string E_EMAIL = "noreply@vishwasonline.com";

                MailMessage mail = new MailMessage();
                SmtpClient smtpclient = new SmtpClient(E_HOST);
                NetworkCredential Credential = new NetworkCredential(E_USER, E_PWD);
                mail.To.Add(MailTo);
                mail.CC.Add("it@vishwasfincap.com");
                mail.From = new MailAddress(E_EMAIL);
                mail.Subject = subject;
                mail.Body = msg;
                mail.IsBodyHtml = true;
                smtpclient.Credentials = Credential;
                if (E_SSL == "1") smtpclient.EnableSsl = true;
                if (E_PORT != "") smtpclient.Port = Convert.ToInt32(E_PORT);
                smtpclient.Send(mail);


                return true;
            }
            catch (Exception ex)
            {
                return false;
            }
        }
    }
}