using Microsoft.AspNetCore.Mvc;
using Mission5Hobby.Models;
using System.Diagnostics;

namespace Mission5Hobby.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;

        public HomeController(ILogger<HomeController> logger)
        {
            _logger = logger;
        }

        // Action for the main hobby page
        public IActionResult Index()
        {
            return View();
        }

        // Action for the calculator page
        public IActionResult Calculator()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}