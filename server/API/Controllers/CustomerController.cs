using BL.ClassesDTO;
using BL.FunctionBL;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Web;
using System.Web.Http;
using DAL;

namespace API.Controllers
{
    [RoutePrefix("api/customer")]

    public class CustomerController:ApiController
    {
        CustomerBL cbl=new CustomerBL();

        // הגדרת המבנה שהשרת מצפה לקבל
        public class LoginParams
        {
            public int id { get; set; }
            public string password { get; set; }
        }

        [HttpPost]
        [Route("login")]
        public IHttpActionResult Login([FromBody] LoginParams data)
        {
            if (data == null) return BadRequest("נתונים ריקים");

            // משתמשים ב-cbl שכבר מוגדר לך למעלה ב-Controller
            var customerDto = cbl.Customerbyid(data.id);

            if (customerDto == null)
                return Content(System.Net.HttpStatusCode.Unauthorized, "משתמש לא קיים");

            if (customerDto.password != data.password)
                return Content(System.Net.HttpStatusCode.Unauthorized, "סיסמה שגויה");

            return Ok(customerDto);
        }



        [Route("getallclients")]

        [HttpGet]

        public List<CustomersDTO> GetAllClients()
        {
            return cbl.GetAllClients();
        }
        [Route("insertclient/{client}")]

        [HttpPost]

        public string InsertClient(CustomersDTO client)
        {
            return cbl.InsertClient(client);
        }
        [Route("updateclient/{client}")]

        [HttpPut]
        public int UpDateClient(CustomersDTO client)
        { return cbl.UpDateClient(client); }
        [Route("deleteclient/{client}")]

        [HttpDelete]

        public int DeleteClient(CustomersDTO client)
        {
            return cbl.DeleteClient(client);
        }
        [Route("getcustomersorderbyname")]


        [HttpGet]
        public List<CustomersDTO> GetCustomersOrderByName()
        {
            return cbl.GetCustomersOrderByName();
        }
        [Route("getcostomerbyid/{id}")]

        [HttpGet]
        public CustomersDTO GetCostomerByID(int id)
        {

            return cbl.Customerbyid(id);
        }
        [Route("GetThreeV")]

        [HttpGet]
        public List<CustomersDTO> GetThreeV()
        {
            return cbl.GetThreeV();
        }
        [Route("getfromcity/{city}")]

        [HttpGet]
        public List<CustomersDTO> GetFromCity(int city)
        {
            return cbl.GetFromCity(city);
        }
        [Route("getdeatailspayments/{id}")]

        [HttpGet]
        public PaymentDTO GetDeatailsPayments(int id)
        {
            return cbl.GetDeatailsPayments(id);
        }



    }
}