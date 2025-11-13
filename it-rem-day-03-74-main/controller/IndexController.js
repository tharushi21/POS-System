
   
        $(document).ready(() => {
            const loginPage = $("#login-page");
            const mainApp = $("#main-app");

            $("#login-form").on("submit", function (e) {
                e.preventDefault();
                const username = $("#username").val();
                const password = $("#password").val();

                if (username === "admin" && password === "1234") {
                    loginPage.addClass("d-none");
                    mainApp.removeClass("d-none");
                } else {
                    alert("❌ Invalid credentials! Try admin / 1234");
                }
            });

            $("#logout-btn").on("click", function () {
                if (confirm("Are you sure you want to logout?")) {
                    mainApp.addClass("d-none");
                    loginPage.removeClass("d-none");
                    $("#login-form")[0].reset();
                }
            });

            $("[data-target]").on("click", function () {
                const target = $(this).data("target");
                $(".page").removeClass("active").addClass("d-none");
                $(`#${target}`).removeClass("d-none").addClass("active");
            });

            // time
            function updateTime() {
                const now = new Date();
                $("#current-time").text(now.toLocaleString());
            }
            setInterval(updateTime, 1000);
            updateTime();
        });
    