namespace BL.ClassesDTO
{
    public class CarsDTO
    {
        public int code { get; set; }
        public int numSeats { get; set; }
        public int level { get; set; } // חזר להיות int כדי לא לשבור פרויקטים אחרים
        public double priceForDay { get; set; }
        public double priceForThreeDaysAndMore { get; set; }
        public string imageUrl { get; set; }
    }
}