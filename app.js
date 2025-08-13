$(document).ready(function () {
    let siteData = {};

    // Load JSON once
    $.getJSON("data.json", function (data) {
        siteData = data;
        loadPage("home");
    });

    // Hash navigation
    $(window).on("hashchange", function () {
        let page = location.hash.substring(1) || "home";
        loadPage(page);
    });

    function loadPage(page) {
        $("#content").fadeOut(200, function () {
            if (page === "home") {
                renderHome();
            } else if (page === "services") {
                renderServices();
            }
            else if (page === "about") {
                renderAbout();
            }
 else if (page === "gallery") {
                renderGallery();
            } else if (page === "vehicles") {
                renderVehicles();
            } else if (page.startsWith("vehicles-type-")) {
                const typeKey = page.replace("vehicles-type-", "");
                renderVehiclesByType(typeKey);
            } else if (page === "contact") {
                renderContact();
            } else if (page === "feedback") {
                renderFeedback();
            }
            else if (page === "sitemap") {
                renderSitemap();
            }
            $("#content").fadeIn(200);
        });
    }

    function renderHome() {
        let html = `
<section>
  <div id="carouselExampleCaptions" class="carousel slide" data-bs-ride="carousel">
    <div class="carousel-indicators">
      <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active" aria-current="true"></button>
      <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1"></button>
      <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2"></button>
    </div>
    <div class="carousel-inner">
      <div class="carousel-item active"><img src="images/Masthead-4-scaled-1-scaled.jpg" class="d-block w-100" alt=""></div>
      <div class="carousel-item"><img src="images/Masthead-2-scaled.jpg" class="d-block w-100" alt=""></div>
      <div class="carousel-item"><img src="https://www.siehs.org/wp-content/uploads/2025/03/Masthead-1-scaled.jpg" class="d-block w-100" alt=""></div>
    </div>
    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
      <span class="carousel-control-prev-icon"></span>
      <span class="visually-hidden">Previous</span>
    </button>
    <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
      <span class="carousel-control-next-icon"></span>
      <span class="visually-hidden">Next</span>
    </button>
  </div>
</section>


        `;
        $("#content").html(html);
        renderVehicles(true);
        renderServices(true);
    }

    function renderAbout() {
    const html = `
        <div class="container">
            <h2 class="mb-4 text-center">About LifeLink</h2>

            <div class="row mb-5">
                <div class="col-md-6">
                    <img src="images/Masthead-1-scaled.jpg" class="img-fluid rounded shadow" alt="About LifeLink">
                </div>
                <div class="col-md-6">
                    <p>LifeLink is dedicated to offering fast, affordable, and well-equipped ambulance services across Pakistan. With a commitment to life-saving missions, our eAmbulances are equipped with ICU/ICCU, A/C and non-A/C configurations to meet every critical need.</p>
                    <p>We proudly serve <strong>15+ cities</strong> and regions, delivering emergency medical services 24/7.</p>
                    <p>Founded by a group of passionate emergency response professionals and developers, LifeLink merges technology with healthcare for timely and life-saving solutions.</p>
                </div>
            </div>

            <h4 class="mb-3">Top Performing eAmbulances</h4>
            <div class="row">
                <div class="col-md-4">
                    <div class="card shadow-sm">
                        <img src="Aman-ambulance-karachi-1.webp" class="card-img-top" alt="Yellow Ambulance">
                        <div class="card-body">
                            <h5 class="card-title">Yellow HiAce Ambulance</h5>
                            <p class="card-text">Highly rated for critical care with 24/7 ICU support.</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card shadow-sm">
                        <img src="Aman-ambulance-karachi-2.webp" class="card-img-top" alt="Gray Ambulance">
                        <div class="card-body">
                            <h5 class="card-title">Gray HiAce Ambulance</h5>
                            <p class="card-text">Reliable transport with modern A/C and cardiac equipment.</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card shadow-sm">
                        <img src="Aman-ambulance-karachi-3.webp" class="card-img-top" alt="White Ambulance">
                        <div class="card-body">
                            <h5 class="card-title">White HiAce Ambulance</h5>
                            <p class="card-text">Efficient long-distance transport with full medical support.</p>
                        </div>
                    </div>
                </div>
            </div>

            <hr class="my-5">

            <div class="text-center">
                <h5>Created By</h5>
                <p>This website is developed by the LifeLink Dev Team, a group of developers, designers, and healthcare specialists focused on improving emergency response through digital innovation.</p>
            </div>
        </div>
    `;

    $("#content").html(html);
}



    function renderServices(append = false) {
    let html = `
    <h2 class="mb-4 text-center">Our Services</h2>
    <div class="row">`;

    siteData.services.forEach(s => {
        html += `
        <div class="col-md-3 mb-4">
            <div class="card text-center shadow-sm h-100">
                <div class="card-body">
                    <i class="bi ${s.icon} text-primary" style="font-size: 40px;"></i>
                    <h5 class="mt-3">${s.title}</h5>
                    <p>${s.text}</p>
                </div>
            </div>
        </div>`;
    });

    html += `</div>`;

    if (append) {
        $("#content").append(html);
    } else {
        $("#content").html(html);
    }
}




    function renderGallery() {
        let html = `<h2 class="mb-4 text-center">Gallery</h2><div class="row">`;
        siteData.gallery.forEach(img => {
            html += `<div class="col-md-3 mb-3">
                        <img src="${img}" class="img-fluid rounded shadow-sm" alt="">
                    </div>`;
        });
        html += `</div>`;
        $("#content").html(html);
    }




    function renderVehicles(append = false) {
        let html = `
<h2 class="mb-4 text-center">Available Vehicles</h2>
<div class="mb-3 row">
  <div class="col-md-4">
    <input id="searchInput" type="text" class="form-control" placeholder="Search by location...">
  </div>
  <div class="col-md-4">
    <select id="sortSelect" class="form-select">
      <option value="default">Sort By</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="title-asc">Name: A to Z</option>
      <option value="title-desc">Name: Z to A</option>
    </select>
  </div>
  <div class="col-md-4">
    <select id="filterType" class="form-select">
      <option value="all">All Types</option>
      <option value="a/c">A/C</option>
      <option value="non-a/c">Non-A/C</option>
      <option value="icu">ICU</option>
      <option value="iccu">ICCU</option>
    </select>
  </div>
</div>
<div id="vehiclesContainer" class="row"></div>
        `;

        if (append) {
            $("#content").append(html);
        } else {
            $("#content").html(html);
        }

displayFilteredVehicles();

        $("#searchInput").on("input", displayFilteredVehicles);
        $("#sortSelect").on("change", displayFilteredVehicles);
        $("#filterType").on("change", displayFilteredVehicles);
    }


    function displayFilteredVehicles() {
        const search = $("#searchInput").val().toLowerCase();
        const sort = $("#sortSelect").val();
        const filter = $("#filterType").val();

        let vehicles = siteData.vehicles.filter(v => {
            let match = v.location.toLowerCase().includes(search);
            if (filter === "a/c") match = match && v.type.toLowerCase() === "a/c";
            else if (filter === "non-a/c") match = match && v.type.toLowerCase() === "non-a/c";
            else if (filter === "icu") match = match && v.equipment.toLowerCase() === "icu";
            else if (filter === "iccu") match = match && v.equipment.toLowerCase() === "iccu";
            return match;
        });

        if (sort === "price-asc") vehicles.sort((a, b) => a.price - b.price);
        else if (sort === "price-desc") vehicles.sort((a, b) => b.price - a.price);
        else if (sort === "title-asc") vehicles.sort((a, b) => a.title.localeCompare(b.title));
        else if (sort === "title-desc") vehicles.sort((a, b) => b.title.localeCompare(a.title));

        let html = "";
        vehicles.forEach(v => {
            html += `<div class="col-md-4 mb-4">
                        <div class="card shadow-sm">
                            <img src="${v.image}" class="card-img-top" alt="${v.title}">
                            <div class="card-body">
                                <h5>${v.title}</h5>
                                <p>${v.description}</p>
                                <p><strong>Type:</strong> ${v.type} | <strong>Equipment:</strong> ${v.equipment}</p>
                                <p class="text-success fw-bold">Price: Rs${v.price}</p>
                                <p class="text-muted"><del>Rs${v.oldPrice}</del></p>
                                <p><i class="bi bi-geo-alt"></i> ${v.location}</p>
                                <a onclick="alert('Ambulance Booked Successfully')" href="#" class="btn btn-primary">Book Now</a>
                            </div>
                        </div>
                    </div>`;
        });

        $("#vehiclesContainer").html(html);
    }


    function renderVehiclesByType(typeKey) {
        let filtered = siteData.vehicles.filter(v => {
            const type = v.type.toLowerCase();
            const equip = v.equipment.toLowerCase();
            if (typeKey === "ac") return type === "a/c";
            if (typeKey === "nonac") return type === "non-a/c";
            if (typeKey === "icu") return equip === "icu";
            if (typeKey === "iccu") return equip === "iccu";
            return true;
        });
        siteData.vehicles = filtered;
        renderVehicles();
    }




    function renderContact() {
        let html = `
<h2 class="mb-4 text-center">Contact Us</h2>
<div class="row">
  <div class="col-md-6">
    <form>
      <div class="mb-3"><input type="text" class="form-control" placeholder="Your Name"></div>
      <div class="mb-3"><input type="email" class="form-control" placeholder="Your Email"></div>
      <div class="mb-3"><textarea class="form-control" placeholder="Message"></textarea></div>
      <button class="btn btn-primary">Submit</button>
    </form>
  </div>
  <div class="col-md-6">
    <iframe class="w-100 rounded" height="300" src="https://maps.google.com/maps?q=Karachi&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
  </div>
</div>`;
        $("#content").html(html);
    }



    function renderFeedback() {
        let html = `
<h2 class="mb-4 text-center">Feedback</h2>
<form>
  <div class="mb-3"><input type="text" class="form-control" placeholder="Your Name"></div>
  <div class="mb-3"><input type="email" class="form-control" placeholder="Your Email"></div>
  <div class="mb-3"><textarea class="form-control" placeholder="Your Feedback"></textarea></div>
  <button class="btn btn-success">Submit Feedback</button>
</form>`;
        $("#content").html(html);
    }


    function renderSitemap() {
    let html = `
        <h2 class="mb-4 text-center">Website Sitemap</h2>
        <ul class="list-group">
            <li class="list-group-item"><a href="#home">Home</a></li>
            <li class="list-group-item"><a href="#services">Services</a></li>
            <li class="list-group-item"><a href="#gallery">Gallery</a></li>
            <li class="list-group-item"><a href="#vehicles">Vehicles</a></li>
            <li class="list-group-item"><a href="#contact">Contact</a></li>
            <li class="list-group-item"><a href="#ambulanceType">eAmbulance Types</a></li>
            <li class="list-group-item"><a href="#feedback">Feedback</a></li>
        </ul>
        <p class="mt-4 text-center text-muted">
            Use this sitemap to navigate quickly through the website sections.
        </p>
    `;
    $("#content").html(html);
}
});
