using System;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Mail;
using System.Web;

namespace vishwasApp.Models
{
    public class common
    {
        // Safe, deserializable fallback so a slow/unavailable blog API never 500s a page.
        private const string EmptyBlogJson = "{\"success\": false, \"count\": 0, \"blogs\": []}";

        private static string GetBlogApiBaseUrl()
        {
            string url = ConfigurationManager.AppSettings["BlogApiBaseUrl"];
            return string.IsNullOrEmpty(url) ? "https://api.vishwasfincap.com/get_blogs" : url;
        }

        private static int GetBlogApiTimeoutMs()
        {
            int timeoutMs;
            if (!int.TryParse(ConfigurationManager.AppSettings["BlogApiTimeoutMs"], out timeoutMs) || timeoutMs <= 0)
            {
                timeoutMs = 15000;
            }
            return timeoutMs;
        }

        // Single hardened entry point for the blog API: bounded timeout + never throws.
        private static string CallBlogApi(string apiUrl)
        {
            try
            {
                // =================== CALL VISHWAS API ===================
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;

                HttpWebRequest request = (HttpWebRequest)WebRequest.Create(apiUrl);
                request.Method = "GET";
                request.ContentType = "application/json";
                request.Timeout = GetBlogApiTimeoutMs();
                request.ReadWriteTimeout = GetBlogApiTimeoutMs();

                string authHeader = ConfigurationManager.AppSettings["BlogApiAuthHeader"];
                if (!string.IsNullOrEmpty(authHeader))
                {
                    request.Headers.Add("Authorization", authHeader);
                }

                using (HttpWebResponse response = (HttpWebResponse)request.GetResponse())
                using (StreamReader reader = new StreamReader(response.GetResponseStream()))
                {
                    return reader.ReadToEnd();
                }
            }
            catch (Exception)
            {
                // API slow, down, or unauthorized -> render the page without blog data
                // instead of throwing an unhandled 500.
                return EmptyBlogJson;
            }
        }

        public static string GetApiBlogById(string ttype)
        {
            string apiUrl = GetBlogApiBaseUrl() + "?blog_id=" + ttype;
            return CallBlogApi(apiUrl);
        }

        public static string GetApiBlogData(string ttype)
        {
            string baseApi = GetBlogApiBaseUrl();
            string sdate;
            string edate = DateTime.Today.ToString("yyyy-MM-dd");
            string apiUrl;

            if (ttype == "Today")
            {
                apiUrl = baseApi + "?from_date=" + edate;
            }
            else if (ttype == "30days")
            {
                sdate = DateTime.Today.AddDays(-30).ToString("yyyy-MM-dd");
                apiUrl = baseApi + "?from_date=" + sdate + "&to_date=" + edate;
            }
            else if (ttype == "180days")
            {
                sdate = DateTime.Today.AddDays(-180).ToString("yyyy-MM-dd");
                apiUrl = baseApi + "?from_date=" + sdate + "&to_date=" + edate;
            }
            else // "7days" and any unknown value default to the last 7 days
            {
                sdate = DateTime.Today.AddDays(-7).ToString("yyyy-MM-dd");
                apiUrl = baseApi + "?from_date=" + sdate + "&to_date=" + edate;
            }

            return CallBlogApi(apiUrl);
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
                string E_HOST = ConfigurationManager.AppSettings["SmtpHost"];
                string E_PORT = ConfigurationManager.AppSettings["SmtpPort"];
                string E_USER = ConfigurationManager.AppSettings["SmtpUser"];
                string E_PWD = ConfigurationManager.AppSettings["SmtpPassword"];
                string E_SSL = ConfigurationManager.AppSettings["SmtpEnableSsl"];
                string E_EMAIL = ConfigurationManager.AppSettings["SmtpFrom"];
                string E_CC = ConfigurationManager.AppSettings["SmtpCc"];

                MailMessage mail = new MailMessage();
                SmtpClient smtpclient = new SmtpClient(E_HOST);
                NetworkCredential Credential = new NetworkCredential(E_USER, E_PWD);
                mail.To.Add(MailTo);
                if (!string.IsNullOrEmpty(E_CC)) mail.CC.Add(E_CC);
                mail.From = new MailAddress(E_EMAIL);
                mail.Subject = subject;
                mail.Body = msg;
                mail.IsBodyHtml = true;
                smtpclient.Credentials = Credential;
                if (E_SSL == "1") smtpclient.EnableSsl = true;
                if (!string.IsNullOrEmpty(E_PORT)) smtpclient.Port = Convert.ToInt32(E_PORT);
                smtpclient.Send(mail);


                return true;
            }
            catch (Exception)
            {
                return false;
            }
        }
    }
}
