using BL.ClassesDTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;
using System.Runtime.ConstrainedExecution;

namespace BL.FunctionBL
{
    public class CarsBL
    {
        DBConnection conn = new DBConnection();

        public List<CarsDTO> GetAllCars()
        {
            List<Cars> listOfCars = conn.GetDbSet<Cars>().ToList();
            return Convert(listOfCars);
        }

        public string InsertCar(CarsDTO cars)
        {
            try
            {
                conn.Execute<Cars>(Convert(cars), DBConnection.ExecuteActions.Insert);
                return cars.level.ToString();
            }
            catch (Exception ex)
            {
                return "error";
            }
        }

        public int UpDateCar(CarsDTO cars)
        {
            try
            {
                conn.Execute<Cars>(Convert(cars), DBConnection.ExecuteActions.Update);
                return 1;
            }
            catch { return 0; }
        }

        public int DeleteCar(CarsDTO cars)
        {
            try
            {
                conn.Execute<Cars>(Convert(cars), DBConnection.ExecuteActions.Delete);
                return 1;
            }
            catch { return 0; }
        }

        public List<CarsDTO> GetCarsBySeats(int numseats)
        {
            return Convert(conn.GetDbSet<Cars>().Where(x => x.numSeats == numseats).ToList());
        }

        public List<CarsDTO> GetCarsByLevel(int level)
        {
            return Convert(conn.GetDbSet<Cars>().Where(x => x.level <= level).ToList());
        }

        public List<CarsDTO> GetCarsByPriceForDay(int price)
        {
            return Convert(conn.GetDbSet<Cars>().Where(x => x.priceForDay <= price).ToList());
        }

        public List<CarsDTO> GetCarsByAllCriterions(int level, int price, int numseats)
        {
            return Convert(conn.GetDbSet<Cars>().Where(x => x.level <= level && x.priceForDay <= price && x.numSeats == numseats).ToList());
        }

        // --- פונקציות ה-Convert המעודכנות ---

        public CarsDTO Convert(Cars car)
        {
            if (car == null) return null;
            CarsDTO car2 = new CarsDTO();
            car2.code = car.code;
            car2.level = car.level; // חזר להיות int
            car2.priceForThreeDaysAndMore = car.priceForThreeDaysAndMore;
            car2.priceForDay = car.priceForDay;
            car2.numSeats = car.numSeats;

            // השורה החשובה: מעבירה את התמונה לאנגולר
            car2.imageUrl = car.ImageUrl;

            return car2;
        }

        public Cars Convert(CarsDTO car2)
        {
            if (car2 == null) return null;
            Cars car = new Cars();
            car.code = car2.code;
            car.level = car2.level;
            car.priceForThreeDaysAndMore = car2.priceForThreeDaysAndMore;
            car.priceForDay = car2.priceForDay;
            car.numSeats = car2.numSeats;

            // מעביר חזרה ל-DB
            car.ImageUrl = car2.imageUrl;

            return car;
        }

        public List<CarsDTO> Convert(List<Cars> cars)
        {
            List<CarsDTO> list = new List<CarsDTO>();
            foreach (Cars car in cars)
            {
                list.Add(Convert(car));
            }
            return list;
        }

        public List<Cars> Convert(List<CarsDTO> cars)
        {
            List<Cars> list = new List<Cars>();
            foreach (CarsDTO car in cars)
            {
                list.Add(Convert(car));
            }
            return list;
        }
    }
}