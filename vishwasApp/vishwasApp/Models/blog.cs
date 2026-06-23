using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace vishwasApp.Models
{
    public class blogData
    {
        public int blog_id { get; set; }

        public string heading { get; set; }

        public string summary { get; set; }

        public string thumbnail { get; set; }

        public string posturl { get; set; }

        public string postdate { get; set; }
    }
}