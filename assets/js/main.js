/* eslint-disable no-undef */
/* eslint-disable func-names */
// eslint-disable-next-line func-names
(function($) {
  const helper = {
    // custom helper function for debounce - how to work see https://codepen.io/Hyubert/pen/abZmXjm
    /**
     * Debounce
     * need for once call function
     *
     * @param { function } - callback function
     * @param { number } - timeout time (ms)
     * @return { function }
     */
    debounce(func, timeout) {
      let timeoutID;
      // eslint-disable-next-line no-param-reassign
      timeout = timeout || 200;
      return function() {
        const scope = this;
        // eslint-disable-next-line prefer-rest-params
        const args = arguments;
        clearTimeout(timeoutID);
        timeoutID = setTimeout(function() {
          func.apply(scope, Array.prototype.slice.call(args));
        }, timeout);
      };
    },
    /**
     * Helper if element exist then call function
     */
    isElementExist(_el, _cb, _argCb) {
      const elem = document.querySelector(_el);
      if (document.body.contains(elem)) {
        try {
          if (arguments.length <= 2) {
            _cb();
          } else {
            _cb(..._argCb);
          }
        } catch (e) {
          // eslint-disable-next-line no-console
          console.log(e);
        }
      }
    },

    /**
     *  viewportCheckerAnimate function
     *
     * @param whatElement - element name
     * @param whatClassAdded - class name if element is in viewport
     * @param classAfterAnimate - class name after element animates
     */
    viewportCheckerAnimate(whatElement, whatClassAdded, classAfterAnimate) {
      jQuery(whatElement)
        .addClass("a-hidden")
        .viewportChecker({
          classToRemove: "a-hidden",
          classToAdd: `animated ${whatClassAdded}`,
          offset: 10,
          callbackFunction(elem) {
            if (classAfterAnimate) {
              elem.on("animationend", () => {
                elem.addClass("animation-end");
              });
            }
          },
        });
    },
    // helpler windowResize
    windowResize(functName) {
      const self = this;
      $(window).on("resize orientationchange", self.debounce(functName, 200));
    },
    /**
     * Init slick slider only on mobile device
     *
     * @param {DOM} $slider
     * @param {array} option - slick slider option
     */
    mobileSlider($slider, option) {
      if (window.matchMedia("(max-width: 768px)").matches) {
        if (!$slider.hasClass("slick-initialized")) {
          $slider.slick(option);
        }
      } else if ($slider.hasClass("slick-initialized")) {
        $slider.slick("unslick");
      }
    },
  };

  const theme = {
    /**
     * Main init function
     */
    init() {
      this.plugins(); // Init all plugins
      this.bindEvents(); // Bind all events
      this.initAnimations(); // Init all animations
    },

    /**
     * Init External Plugins
     */
    plugins() {
      var options = {
        series: [
          {
            name: "Overdue",
            data: [
              44,
              55,
              41,
              67,
              22,
              43,
              44,
              55,
              41,
              67,
              22,
              43,
              0,
              44,
              55,
              41,
              67,
              22,
              43,
              44,
              55,
              41,
              67,
              22,
              43,
            ],
            color: ["#28c5ee"],
          },
          {
            name: "Completed",
            data: [
              13,
              23,
              20,
              8,
              13,
              27,
              13,
              23,
              20,
              8,
              13,
              27,
              0,
              13,
              23,
              20,
              8,
              13,
              27,
              13,
              23,
              20,
              8,
              13,
              27,
            ],
            color: ["#47af2a"],
          },
          {
            name: "Total task",
            data: [
              11,
              17,
              15,
              15,
              21,
              14,
              11,
              17,
              15,
              15,
              21,
              14,
              0,
              11,
              17,
              15,
              15,
              21,
              14,
              11,
              17,
              15,
              15,
              21,
              14,
            ],
            color: ["#d0c094 "],
          },
        ],
        dataLabels: {
          enabled: false, // This removes the numbers from the bars
        },
        tooltip: {
          shared: true, // default true for axis charts; shows all series at the hovered x
          intersect: false,
        },
        chart: {
          type: "bar",
          height: 406,
          // width: 500,
          stacked: true,
          toolbar: {
            show: true,
          },
          zoom: {
            enabled: true,
          },
        },
        grid: {
          position: "front", // Draws grid lines above the series data/chart area
          borderColor: "#e0e0e0",
          strokeDashArray: 5,
          xaxis: {
            lines: {
              show: false, // Hides vertical lines if you only want horizontal ones
            },
          },
          yaxis: {
            lines: {
              show: false, // Enables the horizontal grid lines
            },
          }, // Creates the dashed effect (higher number = longer dashes/gaps)
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              legend: {
                position: "top",
                offsetX: -10,
                offsetY: 0,
              },
            },
          },
        ],
        plotOptions: {
          bar: {
            horizontal: false,
            borderRadius: 10,
            borderRadiusApplication: "end", // 'around', 'end'
            dataLabels: {
              total: {
                enabled: false,
                style: {
                  fontSize: "13px",
                  fontWeight: 900,
                },
              },
            },
          },
        },
        xaxis: {
          categories: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
            "",
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ],
          axisBorder: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
        },
        yaxis: {
          labels: {
            formatter: function(val) {
              return val;
            },
          },
        },
        labels: {
          useSeriesColors: true,
        },
        legend: {
          formatter: function(a, b) {
            // console.log(b.w.globals.colors[b.seriesIndex][0].substr(1, 2));
            let red = b.w.globals.colors[b.seriesIndex][0].substr(1, 2),
              green = b.w.globals.colors[b.seriesIndex][0].substr(3, 2),
              blue = b.w.globals.colors[b.seriesIndex][0].substr(5, 2);
            // console.log(red, green, blue);
            let color =
              "rgba(" +
              parseInt(red, 16) +
              "," +
              parseInt(green, 16) +
              "," +
              parseInt(blue, 16) +
              "," +
              0.2 +
              ")";
            return `<div class='chart-legend'
            style="color:${b.w.globals.colors[b.seriesIndex][0]};
            background-color:${color};
            margin-left:auto;
            "
            >&#x2022; ${a}</div>`;
          },
          horizontalAlign: "left",
          markers: {
            shape: "circle",
            size: 0,
            show: false,
          },
        },
        // stroke: {
        //   width: [3, 3],
        //   curve: "straight",
        //   // 0 = solid, higher numbers (like 5 or 8) create dashes
        //   dashArray: [0, 8],
        // },
        fill: {
          opacity: 1,
        },
        toolbar: {
          show: false,
        },
        responsive: [
          {
            breakpoint: 768, // applies when viewport width < 768 px
            options: {
              chart: {
                type: "bar",
                height: 650,
              },
              plotOptions: {
                bar: { horizontal: true },
              },
            },
          },
        ],
      };
      var options2 = {
        series: [
          {
            name: "Mar",
            data: [
              {
                x: "Mar",
                y: 1292,

                goals: [
                  {
                    name: "Expected",
                    value: 1292,
                    strokeHeight: 5,
                    strokeColor: "rgb(40, 197, 238)",
                  },
                ],
              },
              {
                x: "Apr",
                y: 4432,
                goals: [
                  {
                    name: "Expected",
                    value: 4432,
                    strokeHeight: 5,
                    strokeColor: "rgb(40, 197, 238)",
                  },
                ],
              },
            ],
          },
        ],
        chart: {
          height: 350,
          type: "bar",
          zoom: {
            enabled: true,
          },
        },
        // title: {
        //   text: "Monthly Revenue vs Target",
        //   align: "left",
        // },
        plotOptions: {
          bar: {
            columnWidth: "60%",
          },
        },
        colors: ["rgba(220, 246, 252, 1)"],
        dataLabels: {
          enabled: false,
        },
        legend: {
          show: false,
        },
        grid: {
          position: "front", // Draws grid lines above the series data/chart area
          borderColor: "#e0e0e0",
          strokeDashArray: 5,
          xaxis: {
            lines: {
              show: false, // Hides vertical lines if you only want horizontal ones
            },
          },
          yaxis: {
            lines: {
              show: true, // Enables the horizontal grid lines
            },
          }, // Creates the dashed effect (higher number = longer dashes/gaps)
        },
      };
      var options3 = {
        series: [13, 14, 20, 56],
        chart: {
          // width: 380,
          height: 285,
          type: "pie",
          zoom: {
            enabled: true,
          },
        },
        labels: [
          "United States",
          "Rest Of The World",
          "Not Specified",
          "All Teriitories",
        ],

        colors: ["#47af2a ", "#695d48 ", "#d0c094", "#28c5ee"],
        // title: {
        //   text: "Portfolio Allocation",
        // },
        dataLabels: {
          enabled: false,
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                height: 380,
              },
              legend: {
                // show: false,
                position: "top",
              },
            },
          },
        ],
        legend: {
          formatter: function(a, b) {
            console.log(b.w.seriesData.series[b.seriesIndex]);
            let red = b.w.globals.colors[b.seriesIndex].substr(1, 2),
              green = b.w.globals.colors[b.seriesIndex].substr(3, 2),
              blue = b.w.globals.colors[b.seriesIndex].substr(5, 2);
            // alpha = arguments[1];
            let color =
              "rgba(" +
              parseInt(red, 16) +
              "," +
              parseInt(green, 16) +
              "," +
              parseInt(blue, 16) +
              "," +
              0.2 +
              ")";
            return `
            <div
              class='chart-legend' 
              style="color:${b.w.globals.colors[b.seriesIndex]};
                     background-color:${color};
                     "
            >
              &#x2022; ${a}
            </div>
            <div style="padding-left:20px;font:500 14px / 20px Inter">${
              b.w.seriesData.series[b.seriesIndex]
            }</div>
            `;
          },
          position: "left",
          top: 0,
          itemMargin: {
            vertical: 8,
          },
          // offsetX: 0, // Horizontal offset in pixels
          // offsetY: -250,
          markers: {
            shape: "circle",
            size: 0,
          },
        },
      };
      var options4 = {
        series: [150, 2574],
        chart: {
          // width: 380,
          height: 285,
          type: "donut",
          zoom: {
            enabled: true,
          },
        },
        labels: ["welcome", "Not Specified"],
        colors: ["#47af2a", "#d0c094"],
        // title: {
        //   text: "Portfolio Allocation",
        // },
        dataLabels: {
          enabled: false,
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                height: 380,
              },
              legend: {
                position: "top",
              },
            },
          },
        ],
        plotOptions: {
          pie: {
            donut: {
              size: "85%", // Adjust this percentage to change the ring width/hole size
              labels: {
                show: true,
                name: {
                  show: true,
                  fontSize: "46px",
                  fontFamily: "Helvetica, Arial, sans-serif",
                  color: "#373d3f",
                  fontWeight: 500,
                  offsetY: 20,
                },
                value: {
                  show: true,
                  fontSize: "24px",
                  fontFamily: "Helvetica, Arial, sans-serif",
                  color: "#333",
                  fontWeight: 600,
                  offsetY: -20,
                  formatter: function(val) {
                    return val; // Customize value formatting here if needed
                  },
                },
                total: {
                  label: "Total Oppotuni ties", // Label text next to/above total
                  show: true,
                  showAlways: true,
                  fontFamily: "Helvetica, Arial, sans-serif",
                  fontWeight: 600,
                  color: "#8e999c",
                  formatter: function(w) {
                    // Calculates the sum of all series values
                    return w.globals.seriesTotals.reduce((a, b) => {
                      return a + b;
                    }, 0);
                  },
                },
              },
            },
          },
        },
        legend: {
          horizontalAlign: "center",
          formatter: function(a, b) {
            console.log(b.w.seriesData.series[b.seriesIndex]);
            let red = b.w.globals.colors[b.seriesIndex].substr(1, 2),
              green = b.w.globals.colors[b.seriesIndex].substr(3, 2),
              blue = b.w.globals.colors[b.seriesIndex].substr(5, 2);
            // alpha = arguments[1];
            let color =
              "rgba(" +
              parseInt(red, 16) +
              "," +
              parseInt(green, 16) +
              "," +
              parseInt(blue, 16) +
              "," +
              0.2 +
              ")";
            return `
            <div
              class='chart-legend' 
              style="color:${b.w.globals.colors[b.seriesIndex]};
                     background-color:${color};
                     "
            >
              &#x2022; ${a}
            </div>
            <div style="padding-left:20px;font:500 14px / 20px Inter">${
              b.w.seriesData.series[b.seriesIndex]
            }</div>
            `;
          },
          position: "left",
          offsetY: 0,
          height: 230,
          markers: {
            shape: "circle",
            size: 0,
            show: false,
          },
        },
      };

      var chart = new ApexCharts(document.querySelector("#chart"), options);
      chart.render();

      // var chart2 = new ApexCharts(document.querySelector("#chart-2"), options2);
      // chart2.render();
      // options.yaxis.show = false;
      var chart2 = new ApexCharts(document.querySelector("#chart-2"), options2);
      chart2.render();
      var chart3 = new ApexCharts(document.querySelector("#chart-3"), options3);
      chart3.render();
      var chart4 = new ApexCharts(document.querySelector("#chart-4"), options4);
      chart4.render();

      $("aside").on("mouseenter", () => {
        $("aside").addClass("mouse-on");
      });
      $("aside").on("mouseleave", function() {
        $("aside").removeClass("mouse-on");
      });
      $(".aside-open").on("click", () => {
        $("aside").addClass("mouse-on");
      });

      $(".aside-close").on("click", () => {
        $("aside").removeClass("mouse-on");
      });
      $(".theme-btn").on("click", () => {
        console.log("=[-=-==-=-=-");
        $("body")[0].classList.toggle("dark");
      });
      $(document).ready(function() {});
      var acc = $(".accordion");
      for (let i = 0; i < acc.length; i++) {
        $(".accordion")[i].addEventListener("click", function() {
          $(".accordion")[i].classList.toggle("active");
          console.log($(".accordion")[i].classList);
          var panel = this.nextElementSibling;
          if (panel.style.display === "block") {
            panel.style.display = "none";
          } else {
            panel.style.display = "block";
          }
        });
      }
      $;
      $(".to_down").on("click", () => {
        const currentScroll = $(window).scrollTop();
        let nextSectionIndex = 0;

        $("section").map((index, section, a) => {
          console.log(currentScroll, section);
          if (currentScroll >= $("section")[index].offsetTop - 50) {
            nextSectionIndex = index + 1;
          }
        });

        if (nextSectionIndex < $("section").length) {
          $("section")[nextSectionIndex].scrollIntoView({ behavior: "smooth" });
        }
      });
    },

    /**
     * Bind all events here
     *
     */
    bindEvents() {
      const self = this;
      /** * Run on Document Ready ** */
      $(document).ready(function() {
        self.smoothScrollLinks();

        helper.isElementExist(".slider-slides", theme.initSlider);
        helper.isElementExist(".tab", theme.initTab);
        helper.isElementExist(".accordion", theme.initAccordion);

        // toggle menu on click hamburger
        $(".hamburger").on("click", function() {
          $(".header").toggleClass("is-opened");
        });
      });

      /** * Run on Window Load ** */
      $(window).on("scroll", function() {
        if ($(window).scrollTop() >= 50)
          $(".header").addClass("header--sticky");
        else $(".header").removeClass("header--sticky");
      });
    },

    /**
     * init scroll revealing animations function
     */
    initAnimations() {
      helper.viewportCheckerAnimate(".a-up", "fadeInUp", true);
      helper.viewportCheckerAnimate(".a-down", "fadeInDown");
      helper.viewportCheckerAnimate(".a-left", "fadeInLeft");
      helper.viewportCheckerAnimate(".a-right", "fadeInRight");
      helper.viewportCheckerAnimate(".a-top", "fade");
    },

    /**
     * Smooth Scroll link
     */
    smoothScrollLinks() {
      $('a[href^="#"').on("click touchstart", function() {
        const target = $(this).attr("href");
        if (target !== "#" && $(target).length > 0) {
          const offset = $(target).offset().top;
          $("html, body").animate(
            {
              scrollTop: offset,
            },
            500,
          );
        }
        return false;
      });
    },

    /**
     * init slider
     */
    initSlider() {
      if ($(".slider-slide").length > 1) {
        $(".slider-slides").slick({
          arrows: false,
          dots: true,
          autoplay: true,
          slidesToShow: 4,
          responsive: [
            {
              breakpoint: 768,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 2,
              },
            },
          ],
        });
      }
    },
    /**
     * init Tab
     */
    initTab() {
      // show tab on click
      $(".tab-link").on("click", function() {
        const tabId = $(this).attr("data-target");
        $(".tab-link").removeClass("is-active");
        $(".tab-content").removeClass("is-active");
        $(this).addClass("is-active");
        $(tabId).addClass("is-active");
      });
    },

    /**
     * init accordion
     */
    initAccordion() {
      $(".accordion-header").on("click", function() {
        const $accordion = $(this).closest(".accordion");
        $accordion.toggleClass("is-opened");
        $(".accordion-content", $accordion).slideToggle();
      });
    },
  };

  // Initialize Theme
  theme.init();
})(jQuery);
