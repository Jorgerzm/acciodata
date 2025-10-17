import {
  __commonJS
} from "./chunk-KBUIKKCC.js";

// node_modules/highcharts/highcharts-more.src.js
var require_highcharts_more_src = __commonJS({
  "node_modules/highcharts/highcharts-more.src.js"(exports, module) {
    (function(factory) {
      if (typeof module === "object" && module.exports) {
        factory["default"] = factory;
        module.exports = factory;
      } else if (typeof define === "function" && define.amd) {
        define("highcharts/highcharts-more", ["highcharts"], function(Highcharts2) {
          factory(Highcharts2);
          factory.Highcharts = Highcharts2;
          return factory;
        });
      } else {
        factory(typeof Highcharts !== "undefined" ? Highcharts : void 0);
      }
    })(function(Highcharts2) {
      "use strict";
      var _modules = Highcharts2 ? Highcharts2._modules : {};
      function _registerModule(obj, path, args, fn) {
        if (!obj.hasOwnProperty(path)) {
          obj[path] = fn.apply(null, args);
          if (typeof CustomEvent === "function") {
            window.dispatchEvent(
              new CustomEvent(
                "HighchartsModuleLoaded",
                {
                  detail: { path, module: obj[path] }
                }
              )
            );
          }
        }
      }
      _registerModule(_modules, "Extensions/Pane.js", [_modules["Core/Chart/Chart.js"], _modules["Series/CenteredUtilities.js"], _modules["Core/Globals.js"], _modules["Core/Pointer.js"], _modules["Core/Utilities.js"]], function(Chart, CU, H, Pointer, U) {
        var addEvent = U.addEvent, correctFloat = U.correctFloat, defined = U.defined, extend = U.extend, merge = U.merge, pick = U.pick, splat = U.splat;
        Chart.prototype.collectionsWithUpdate.push("pane");
        var Pane = (
          /** @class */
          (function() {
            function Pane2(options, chart) {
              this.background = void 0;
              this.center = void 0;
              this.chart = void 0;
              this.options = void 0;
              this.coll = "pane";
              this.defaultOptions = {
                /**
                 * The end angle of the polar X axis or gauge value axis, given in
                 * degrees where 0 is north. Defaults to [startAngle](#pane.startAngle)
                 * + 360.
                 *
                 * @sample {highcharts} highcharts/demo/gauge-vu-meter/
                 *         VU-meter with custom start and end angle
                 *
                 * @type      {number}
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption pane.endAngle
                 */
                /**
                 * The center of a polar chart or angular gauge, given as an array
                 * of [x, y] positions. Positions can be given as integers that
                 * transform to pixels, or as percentages of the plot area size.
                 *
                 * @sample {highcharts} highcharts/demo/gauge-vu-meter/
                 *         Two gauges with different center
                 *
                 * @type    {Array<string|number>}
                 * @default ["50%", "50%"]
                 * @since   2.3.0
                 * @product highcharts
                 */
                center: ["50%", "50%"],
                /**
                 * The size of the pane, either as a number defining pixels, or a
                 * percentage defining a percentage of the available plot area (the
                 * smallest of the plot height or plot width).
                 *
                 * @sample {highcharts} highcharts/demo/gauge-vu-meter/
                 *         Smaller size
                 *
                 * @type    {number|string}
                 * @product highcharts
                 */
                size: "85%",
                /**
                 * The inner size of the pane, either as a number defining pixels, or a
                 * percentage defining a percentage of the pane's size.
                 *
                 * @sample {highcharts} highcharts/series-polar/column-inverted-inner
                 *         The inner size set to 20%
                 *
                 * @type    {number|string}
                 * @product highcharts
                 */
                innerSize: "0%",
                /**
                 * The start angle of the polar X axis or gauge axis, given in degrees
                 * where 0 is north. Defaults to 0.
                 *
                 * @sample {highcharts} highcharts/demo/gauge-vu-meter/
                 *         VU-meter with custom start and end angle
                 *
                 * @since   2.3.0
                 * @product highcharts
                 */
                startAngle: 0
              };
              this.defaultBackgroundOptions = {
                /**
                 * The class name for this background.
                 *
                 * @sample {highcharts} highcharts/css/pane/
                 *         Panes styled by CSS
                 * @sample {highstock} highcharts/css/pane/
                 *         Panes styled by CSS
                 * @sample {highmaps} highcharts/css/pane/
                 *         Panes styled by CSS
                 *
                 * @type      {string}
                 * @default   highcharts-pane
                 * @since     5.0.0
                 * @apioption pane.background.className
                 */
                /**
                 * The shape of the pane background. When `solid`, the background
                 * is circular. When `arc`, the background extends only from the min
                 * to the max of the value axis.
                 *
                 * @type    {Highcharts.PaneBackgroundShapeValue}
                 * @since   2.3.0
                 * @product highcharts
                 */
                shape: "circle",
                /**
                 * The pixel border width of the pane background.
                 *
                 * @since 2.3.0
                 * @product highcharts
                 */
                borderWidth: 1,
                /**
                 * The pane background border color.
                 *
                 * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
                 * @since   2.3.0
                 * @product highcharts
                 */
                borderColor: "#cccccc",
                /**
                 * The background color or gradient for the pane.
                 *
                 * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
                 * @default { linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 }, stops: [[0, #ffffff], [1, #e6e6e6]] }
                 * @since   2.3.0
                 * @product highcharts
                 */
                backgroundColor: {
                  /** @ignore-option */
                  linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                  /** @ignore-option */
                  stops: [
                    [
                      0,
                      "#ffffff"
                      /* Palette.backgroundColor */
                    ],
                    [
                      1,
                      "#e6e6e6"
                      /* Palette.neutralColor10 */
                    ]
                  ]
                },
                /** @ignore-option */
                from: -Number.MAX_VALUE,
                /**
                 * The inner radius of the pane background. Can be either numeric
                 * (pixels) or a percentage string.
                 *
                 * @type    {number|string}
                 * @since   2.3.0
                 * @product highcharts
                 */
                innerRadius: 0,
                /** @ignore-option */
                to: Number.MAX_VALUE,
                /**
                 * The outer radius of the circular pane background. Can be either
                 * numeric (pixels) or a percentage string.
                 *
                 * @type     {number|string}
                 * @since    2.3.0
                 * @product  highcharts
                 */
                outerRadius: "105%"
              };
              this.init(options, chart);
            }
            Pane2.prototype.init = function(options, chart) {
              this.chart = chart;
              this.background = [];
              chart.pane.push(this);
              this.setOptions(options);
            };
            Pane2.prototype.setOptions = function(options) {
              this.options = options = merge(this.defaultOptions, this.chart.angular ? { background: {} } : void 0, options);
            };
            Pane2.prototype.render = function() {
              var options = this.options, backgroundOption = this.options.background, renderer = this.chart.renderer, len, i;
              if (!this.group) {
                this.group = renderer.g("pane-group").attr({ zIndex: options.zIndex || 0 }).add();
              }
              this.updateCenter();
              if (backgroundOption) {
                backgroundOption = splat(backgroundOption);
                len = Math.max(backgroundOption.length, this.background.length || 0);
                for (i = 0; i < len; i++) {
                  if (backgroundOption[i] && this.axis) {
                    this.renderBackground(merge(this.defaultBackgroundOptions, backgroundOption[i]), i);
                  } else if (this.background[i]) {
                    this.background[i] = this.background[i].destroy();
                    this.background.splice(i, 1);
                  }
                }
              }
            };
            Pane2.prototype.renderBackground = function(backgroundOptions, i) {
              var method = "animate", attribs = {
                "class": "highcharts-pane " + (backgroundOptions.className || "")
              };
              if (!this.chart.styledMode) {
                extend(attribs, {
                  "fill": backgroundOptions.backgroundColor,
                  "stroke": backgroundOptions.borderColor,
                  "stroke-width": backgroundOptions.borderWidth
                });
              }
              if (!this.background[i]) {
                this.background[i] = this.chart.renderer.path().add(this.group);
                method = "attr";
              }
              this.background[i][method]({
                "d": this.axis.getPlotBandPath(backgroundOptions.from, backgroundOptions.to, backgroundOptions)
              }).attr(attribs);
            };
            Pane2.prototype.updateCenter = function(axis) {
              this.center = (axis || this.axis || {}).center = CU.getCenter.call(this);
            };
            Pane2.prototype.update = function(options, redraw) {
              merge(true, this.options, options);
              this.setOptions(this.options);
              this.render();
              this.chart.axes.forEach(function(axis) {
                if (axis.pane === this) {
                  axis.pane = null;
                  axis.update({}, redraw);
                }
              }, this);
            };
            return Pane2;
          })()
        );
        function isInsidePane(x, y, center, startAngle, endAngle) {
          var insideSlice = true;
          var cx = center[0], cy = center[1];
          var distance = Math.sqrt(Math.pow(x - cx, 2) + Math.pow(y - cy, 2));
          if (defined(startAngle) && defined(endAngle)) {
            var angle = Math.atan2(
              correctFloat(y - cy, 8),
              correctFloat(x - cx, 8)
            );
            if (endAngle !== startAngle) {
              if (startAngle > endAngle) {
                insideSlice = angle >= startAngle && angle <= Math.PI || angle <= endAngle && angle >= -Math.PI;
              } else {
                insideSlice = angle >= startAngle && angle <= correctFloat(endAngle, 8);
              }
            }
          }
          return distance <= Math.ceil(center[2] / 2) && insideSlice;
        }
        Chart.prototype.getHoverPane = function(eventArgs) {
          var chart = this;
          var hoverPane;
          if (eventArgs) {
            chart.pane.forEach(function(pane) {
              var x = eventArgs.chartX - chart.plotLeft, y = eventArgs.chartY - chart.plotTop;
              if (isInsidePane(x, y, pane.center)) {
                hoverPane = pane;
              }
            });
          }
          return hoverPane;
        };
        addEvent(Chart, "afterIsInsidePlot", function(e) {
          var _a;
          var chart = this;
          if (chart.polar) {
            if (e.options.inverted) {
              _a = [e.y, e.x], e.x = _a[0], e.y = _a[1];
            }
            e.isInsidePlot = chart.pane.some(function(pane) {
              return isInsidePane(e.x, e.y, pane.center, pane.axis && pane.axis.normalizedStartAngleRad, pane.axis && pane.axis.normalizedEndAngleRad);
            });
          }
        });
        addEvent(Pointer, "beforeGetHoverData", function(eventArgs) {
          var chart = this.chart;
          if (chart.polar) {
            chart.hoverPane = chart.getHoverPane(eventArgs);
            eventArgs.filter = function(s) {
              return s.visible && !(!eventArgs.shared && s.directTouch) && // #3821
              pick(s.options.enableMouseTracking, true) && (!chart.hoverPane || s.xAxis.pane === chart.hoverPane);
            };
          } else {
            chart.hoverPane = void 0;
          }
        });
        addEvent(Pointer, "afterGetHoverData", function(eventArgs) {
          var chart = this.chart;
          if (eventArgs.hoverPoint && eventArgs.hoverPoint.plotX && eventArgs.hoverPoint.plotY && chart.hoverPane && !isInsidePane(eventArgs.hoverPoint.plotX, eventArgs.hoverPoint.plotY, chart.hoverPane.center)) {
            eventArgs.hoverPoint = void 0;
          }
        });
        H.Pane = Pane;
        return H.Pane;
      });
      _registerModule(_modules, "Series/AreaRange/AreaRangePoint.js", [_modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var _a = SeriesRegistry.seriesTypes.area.prototype, AreaPoint = _a.pointClass, areaProto = _a.pointClass.prototype;
        var defined = U.defined, isNumber = U.isNumber;
        var AreaRangePoint = (
          /** @class */
          (function(_super) {
            __extends(AreaRangePoint2, _super);
            function AreaRangePoint2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.high = void 0;
              _this.low = void 0;
              _this.options = void 0;
              _this.plotX = void 0;
              _this.series = void 0;
              return _this;
            }
            AreaRangePoint2.prototype.setState = function() {
              var prevState = this.state, series = this.series, isPolar = series.chart.polar;
              if (!defined(this.plotHigh)) {
                this.plotHigh = series.yAxis.toPixels(this.high, true);
              }
              if (!defined(this.plotLow)) {
                this.plotLow = this.plotY = series.yAxis.toPixels(this.low, true);
              }
              if (series.stateMarkerGraphic) {
                series.lowerStateMarkerGraphic = series.stateMarkerGraphic;
                series.stateMarkerGraphic = series.upperStateMarkerGraphic;
              }
              this.graphic = this.graphics && this.graphics[1];
              this.plotY = this.plotHigh;
              if (isPolar && isNumber(this.plotHighX)) {
                this.plotX = this.plotHighX;
              }
              areaProto.setState.apply(this, arguments);
              this.state = prevState;
              this.plotY = this.plotLow;
              this.graphic = this.graphics && this.graphics[0];
              if (isPolar && isNumber(this.plotLowX)) {
                this.plotX = this.plotLowX;
              }
              if (series.stateMarkerGraphic) {
                series.upperStateMarkerGraphic = series.stateMarkerGraphic;
                series.stateMarkerGraphic = series.lowerStateMarkerGraphic;
                series.lowerStateMarkerGraphic = void 0;
              }
              areaProto.setState.apply(this, arguments);
            };
            AreaRangePoint2.prototype.haloPath = function() {
              var isPolar = this.series.chart.polar;
              var path = [];
              this.plotY = this.plotLow;
              if (isPolar && isNumber(this.plotLowX)) {
                this.plotX = this.plotLowX;
              }
              if (this.isInside) {
                path = areaProto.haloPath.apply(this, arguments);
              }
              this.plotY = this.plotHigh;
              if (isPolar && isNumber(this.plotHighX)) {
                this.plotX = this.plotHighX;
              }
              if (this.isTopInside) {
                path = path.concat(areaProto.haloPath.apply(this, arguments));
              }
              return path;
            };
            AreaRangePoint2.prototype.isValid = function() {
              return isNumber(this.low) && isNumber(this.high);
            };
            return AreaRangePoint2;
          })(AreaPoint)
        );
        return AreaRangePoint;
      });
      _registerModule(_modules, "Series/AreaRange/AreaRangeSeries.js", [_modules["Series/AreaRange/AreaRangePoint.js"], _modules["Core/Globals.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(AreaRangePoint, H, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var noop = H.noop;
        var _a = SeriesRegistry.seriesTypes, AreaSeries = _a.area, areaProto = _a.area.prototype, columnProto = _a.column.prototype;
        var addEvent = U.addEvent, defined = U.defined, extend = U.extend, isArray = U.isArray, isNumber = U.isNumber, pick = U.pick, merge = U.merge;
        var areaRangeSeriesOptions = {
          /**
           * @see [fillColor](#plotOptions.arearange.fillColor)
           * @see [fillOpacity](#plotOptions.arearange.fillOpacity)
           *
           * @apioption plotOptions.arearange.color
           */
          /**
           * @default   low
           * @apioption plotOptions.arearange.colorKey
           */
          /**
           * @see [color](#plotOptions.arearange.color)
           * @see [fillOpacity](#plotOptions.arearange.fillOpacity)
           *
           * @apioption plotOptions.arearange.fillColor
           */
          /**
           * @see [color](#plotOptions.arearange.color)
           * @see [fillColor](#plotOptions.arearange.fillColor)
           *
           * @default   {highcharts} 0.75
           * @default   {highstock} 0.75
           * @apioption plotOptions.arearange.fillOpacity
           */
          /**
               * Whether to apply a drop shadow to the graph line. Since 2.3 the
               * shadow can be an object configuration containing `color`,
          `offsetX`,
               * `offsetY`,
          `opacity` and `width`.
               *
               * @type      {boolean|Highcharts.ShadowOptionsObject}
               * @product   highcharts
               * @apioption plotOptions.arearange.shadow
               */
          /**
           * Pixel width of the arearange graph line.
           *
           * @since 2.3.0
           *
           * @private
           */
          lineWidth: 1,
          /**
           * @type {number|null}
           */
          threshold: null,
          tooltip: {
            pointFormat: '<span style="color:{series.color}">●</span> {series.name}: <b>{point.low}</b> - <b>{point.high}</b><br/>'
          },
          /**
           * Whether the whole area or just the line should respond to mouseover
           * tooltips and other mouse or touch events.
           *
           * @since 2.3.0
           *
           * @private
           */
          trackByArea: true,
          /**
               * Extended data labels for range series types. Range series data
               * labels use no `x` and `y` options. Instead,
          they have `xLow`,
               * `xHigh`,
          `yLow` and `yHigh` options to allow the higher and lower
               * data label sets individually.
               *
               * @declare Highcharts.SeriesAreaRangeDataLabelsOptionsObject
               * @exclude x,
          y
               * @since   2.3.0
               * @product highcharts highstock
               *
               * @private
               */
          dataLabels: {
            align: void 0,
            verticalAlign: void 0,
            /**
             * X offset of the lower data labels relative to the point value.
             *
             * @sample highcharts/plotoptions/arearange-datalabels/
             *         Data labels on range series
             * @sample highcharts/plotoptions/arearange-datalabels/
             *         Data labels on range series
             */
            xLow: 0,
            /**
             * X offset of the higher data labels relative to the point value.
             *
             * @sample highcharts/plotoptions/arearange-datalabels/
             *         Data labels on range series
             */
            xHigh: 0,
            /**
             * Y offset of the lower data labels relative to the point value.
             *
             * @sample highcharts/plotoptions/arearange-datalabels/
             *         Data labels on range series
             */
            yLow: 0,
            /**
             * Y offset of the higher data labels relative to the point value.
             *
             * @sample highcharts/plotoptions/arearange-datalabels/
             *         Data labels on range series
             */
            yHigh: 0
          }
        };
        var AreaRangeSeries = (
          /** @class */
          (function(_super) {
            __extends(AreaRangeSeries2, _super);
            function AreaRangeSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.options = void 0;
              _this.points = void 0;
              _this.lowerStateMarkerGraphic = void 0;
              _this.xAxis = void 0;
              return _this;
            }
            AreaRangeSeries2.prototype.toYData = function(point) {
              return [point.low, point.high];
            };
            AreaRangeSeries2.prototype.highToXY = function(point) {
              var chart = this.chart, xy = this.xAxis.postTranslate(
                point.rectPlotX || 0,
                this.yAxis.len - (point.plotHigh || 0)
              );
              point.plotHighX = xy.x - chart.plotLeft;
              point.plotHigh = xy.y - chart.plotTop;
              point.plotLowX = point.plotX;
            };
            AreaRangeSeries2.prototype.getGraphPath = function(points) {
              var highPoints = [], highAreaPoints = [], getGraphPath = areaProto.getGraphPath, options = this.options, polar = this.chart.polar, connectEnds = polar && options.connectEnds !== false, connectNulls = options.connectNulls;
              var i, point, pointShim, step = options.step;
              points = points || this.points;
              i = points.length;
              while (i--) {
                point = points[i];
                var highAreaPoint = polar ? {
                  plotX: point.rectPlotX,
                  plotY: point.yBottom,
                  doCurve: false
                  // #5186, gaps in areasplinerange fill
                } : {
                  plotX: point.plotX,
                  plotY: point.plotY,
                  doCurve: false
                  // #5186, gaps in areasplinerange fill
                };
                if (!point.isNull && !connectEnds && !connectNulls && (!points[i + 1] || points[i + 1].isNull)) {
                  highAreaPoints.push(highAreaPoint);
                }
                pointShim = {
                  polarPlotY: point.polarPlotY,
                  rectPlotX: point.rectPlotX,
                  yBottom: point.yBottom,
                  // plotHighX is for polar charts
                  plotX: pick(point.plotHighX, point.plotX),
                  plotY: point.plotHigh,
                  isNull: point.isNull
                };
                highAreaPoints.push(pointShim);
                highPoints.push(pointShim);
                if (!point.isNull && !connectEnds && !connectNulls && (!points[i - 1] || points[i - 1].isNull)) {
                  highAreaPoints.push(highAreaPoint);
                }
              }
              var lowerPath = getGraphPath.call(
                this,
                points
              );
              if (step) {
                if (step === true) {
                  step = "left";
                }
                options.step = {
                  left: "right",
                  center: "center",
                  right: "left"
                }[step];
              }
              var higherPath = getGraphPath.call(
                this,
                highPoints
              );
              var higherAreaPath = getGraphPath.call(
                this,
                highAreaPoints
              );
              options.step = step;
              var linePath = [].concat(
                lowerPath,
                higherPath
              );
              if (!this.chart.polar && higherAreaPath[0] && higherAreaPath[0][0] === "M") {
                higherAreaPath[0] = [
                  "L",
                  higherAreaPath[0][1],
                  higherAreaPath[0][2]
                ];
              }
              this.graphPath = linePath;
              this.areaPath = lowerPath.concat(higherAreaPath);
              linePath.isArea = true;
              linePath.xMap = lowerPath.xMap;
              this.areaPath.xMap = lowerPath.xMap;
              return linePath;
            };
            AreaRangeSeries2.prototype.drawDataLabels = function() {
              var data = this.points, length = data.length, originalDataLabels = [], dataLabelOptions = this.options.dataLabels, inverted = this.chart.inverted;
              var i, point, up, upperDataLabelOptions, lowerDataLabelOptions;
              if (dataLabelOptions) {
                if (isArray(dataLabelOptions)) {
                  upperDataLabelOptions = dataLabelOptions[0] || {
                    enabled: false
                  };
                  lowerDataLabelOptions = dataLabelOptions[1] || {
                    enabled: false
                  };
                } else {
                  upperDataLabelOptions = extend({}, dataLabelOptions);
                  upperDataLabelOptions.x = dataLabelOptions.xHigh;
                  upperDataLabelOptions.y = dataLabelOptions.yHigh;
                  lowerDataLabelOptions = extend({}, dataLabelOptions);
                  lowerDataLabelOptions.x = dataLabelOptions.xLow;
                  lowerDataLabelOptions.y = dataLabelOptions.yLow;
                }
                if (upperDataLabelOptions.enabled || this._hasPointLabels) {
                  i = length;
                  while (i--) {
                    point = data[i];
                    if (point) {
                      var _a2 = point.plotHigh, plotHigh = _a2 === void 0 ? 0 : _a2, _b = point.plotLow, plotLow = _b === void 0 ? 0 : _b;
                      up = upperDataLabelOptions.inside ? plotHigh < plotLow : plotHigh > plotLow;
                      point.y = point.high;
                      point._plotY = point.plotY;
                      point.plotY = plotHigh;
                      originalDataLabels[i] = point.dataLabel;
                      point.dataLabel = point.dataLabelUpper;
                      point.below = up;
                      if (inverted) {
                        if (!upperDataLabelOptions.align) {
                          upperDataLabelOptions.align = up ? "right" : "left";
                        }
                      } else {
                        if (!upperDataLabelOptions.verticalAlign) {
                          upperDataLabelOptions.verticalAlign = up ? "top" : "bottom";
                        }
                      }
                    }
                  }
                  this.options.dataLabels = upperDataLabelOptions;
                  if (areaProto.drawDataLabels) {
                    areaProto.drawDataLabels.apply(this, arguments);
                  }
                  i = length;
                  while (i--) {
                    point = data[i];
                    if (point) {
                      point.dataLabelUpper = point.dataLabel;
                      point.dataLabel = originalDataLabels[i];
                      delete point.dataLabels;
                      point.y = point.low;
                      point.plotY = point._plotY;
                    }
                  }
                }
                if (lowerDataLabelOptions.enabled || this._hasPointLabels) {
                  i = length;
                  while (i--) {
                    point = data[i];
                    if (point) {
                      var _c = point.plotHigh, plotHigh = _c === void 0 ? 0 : _c, _d = point.plotLow, plotLow = _d === void 0 ? 0 : _d;
                      up = lowerDataLabelOptions.inside ? plotHigh < plotLow : plotHigh > plotLow;
                      point.below = !up;
                      if (inverted) {
                        if (!lowerDataLabelOptions.align) {
                          lowerDataLabelOptions.align = up ? "left" : "right";
                        }
                      } else {
                        if (!lowerDataLabelOptions.verticalAlign) {
                          lowerDataLabelOptions.verticalAlign = up ? "bottom" : "top";
                        }
                      }
                    }
                  }
                  this.options.dataLabels = lowerDataLabelOptions;
                  if (areaProto.drawDataLabels) {
                    areaProto.drawDataLabels.apply(this, arguments);
                  }
                }
                if (upperDataLabelOptions.enabled) {
                  i = length;
                  while (i--) {
                    point = data[i];
                    if (point) {
                      point.dataLabels = [
                        point.dataLabelUpper,
                        point.dataLabel
                      ].filter(function(label) {
                        return !!label;
                      });
                    }
                  }
                }
                this.options.dataLabels = dataLabelOptions;
              }
            };
            AreaRangeSeries2.prototype.alignDataLabel = function() {
              columnProto.alignDataLabel.apply(this, arguments);
            };
            AreaRangeSeries2.prototype.drawPoints = function() {
              var series = this, pointLength = series.points.length;
              var i, point;
              areaProto.drawPoints.apply(series, arguments);
              i = 0;
              while (i < pointLength) {
                point = series.points[i];
                point.graphics = point.graphics || [];
                point.origProps = {
                  plotY: point.plotY,
                  plotX: point.plotX,
                  isInside: point.isInside,
                  negative: point.negative,
                  zone: point.zone,
                  y: point.y
                };
                if (point.graphic || point.graphics[0]) {
                  point.graphics[0] = point.graphic;
                }
                point.graphic = point.graphics[1];
                point.plotY = point.plotHigh;
                if (defined(point.plotHighX)) {
                  point.plotX = point.plotHighX;
                }
                point.y = pick(point.high, point.origProps.y);
                point.negative = point.y < (series.options.threshold || 0);
                if (series.zones.length) {
                  point.zone = point.getZone();
                }
                if (!series.chart.polar) {
                  point.isInside = point.isTopInside = typeof point.plotY !== "undefined" && point.plotY >= 0 && point.plotY <= series.yAxis.len && // #3519
                  point.plotX >= 0 && point.plotX <= series.xAxis.len;
                }
                i++;
              }
              areaProto.drawPoints.apply(series, arguments);
              i = 0;
              while (i < pointLength) {
                point = series.points[i];
                point.graphics = point.graphics || [];
                if (point.graphic || point.graphics[1]) {
                  point.graphics[1] = point.graphic;
                }
                point.graphic = point.graphics[0];
                if (point.origProps) {
                  extend(point, point.origProps);
                  delete point.origProps;
                }
                i++;
              }
            };
            AreaRangeSeries2.defaultOptions = merge(AreaSeries.defaultOptions, areaRangeSeriesOptions);
            return AreaRangeSeries2;
          })(AreaSeries)
        );
        addEvent(AreaRangeSeries, "afterTranslate", function() {
          var _this = this;
          if (this.pointArrayMap.join(",") === "low,high") {
            this.points.forEach(function(point) {
              var high = point.high, plotY = point.plotY;
              if (point.isNull) {
                point.plotY = void 0;
              } else {
                point.plotLow = plotY;
                point.plotHigh = isNumber(high) ? _this.yAxis.translate(_this.dataModify ? _this.dataModify.modifyValue(high) : high, false, true, void 0, true) : void 0;
                if (_this.dataModify) {
                  point.yBottom = point.plotHigh;
                }
              }
            });
          }
        }, { order: 0 });
        addEvent(AreaRangeSeries, "afterTranslate", function() {
          var _this = this;
          var inverted = this.chart.inverted;
          this.points.forEach(function(point) {
            if (_this.chart.polar) {
              _this.highToXY(point);
              point.plotLow = point.plotY;
              point.tooltipPos = [
                ((point.plotHighX || 0) + (point.plotLowX || 0)) / 2,
                ((point.plotHigh || 0) + (point.plotLow || 0)) / 2
              ];
            } else {
              var tooltipPos = point.pos(
                false,
                point.plotLow
              ), posHigh = point.pos(
                false,
                point.plotHigh
              );
              if (tooltipPos && posHigh) {
                tooltipPos[0] = (tooltipPos[0] + posHigh[0]) / 2;
                tooltipPos[1] = (tooltipPos[1] + posHigh[1]) / 2;
              }
              point.tooltipPos = tooltipPos;
            }
          });
        }, { order: 3 });
        extend(AreaRangeSeries.prototype, {
          deferTranslatePolar: true,
          pointArrayMap: ["low", "high"],
          pointClass: AreaRangePoint,
          pointValKey: "low",
          setStackedPoints: noop
        });
        SeriesRegistry.registerSeriesType("arearange", AreaRangeSeries);
        "";
        return AreaRangeSeries;
      });
      _registerModule(_modules, "Series/AreaSplineRange/AreaSplineRangeSeries.js", [_modules["Series/AreaRange/AreaRangeSeries.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(AreaRangeSeries, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var splineProto = SeriesRegistry.seriesTypes.spline.prototype;
        var merge = U.merge, extend = U.extend;
        var AreaSplineRangeSeries = (
          /** @class */
          (function(_super) {
            __extends(AreaSplineRangeSeries2, _super);
            function AreaSplineRangeSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.options = void 0;
              _this.data = void 0;
              _this.points = void 0;
              return _this;
            }
            AreaSplineRangeSeries2.defaultOptions = merge(AreaRangeSeries.defaultOptions);
            return AreaSplineRangeSeries2;
          })(AreaRangeSeries)
        );
        extend(AreaSplineRangeSeries.prototype, {
          getPointSpline: splineProto.getPointSpline
        });
        SeriesRegistry.registerSeriesType("areasplinerange", AreaSplineRangeSeries);
        "";
        return AreaSplineRangeSeries;
      });
      _registerModule(_modules, "Series/BoxPlot/BoxPlotSeries.js", [_modules["Series/Column/ColumnSeries.js"], _modules["Core/Globals.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(ColumnSeries, H, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var noop = H.noop;
        var extend = U.extend, merge = U.merge, pick = U.pick;
        var BoxPlotSeries = (
          /** @class */
          (function(_super) {
            __extends(BoxPlotSeries2, _super);
            function BoxPlotSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.options = void 0;
              _this.points = void 0;
              return _this;
            }
            BoxPlotSeries2.prototype.pointAttribs = function() {
              return {};
            };
            BoxPlotSeries2.prototype.translate = function() {
              var series = this, yAxis = series.yAxis, pointArrayMap = series.pointArrayMap;
              _super.prototype.translate.apply(series);
              series.points.forEach(function(point) {
                pointArrayMap.forEach(function(key) {
                  if (point[key] !== null) {
                    point[key + "Plot"] = yAxis.translate(point[key], 0, 1, 0, 1);
                  }
                });
                point.plotHigh = point.highPlot;
              });
            };
            BoxPlotSeries2.prototype.drawPoints = function() {
              var series = this, points = series.points, options = series.options, chart = series.chart, renderer = chart.renderer, q1Plot, q3Plot, highPlot, lowPlot, medianPlot, medianPath, crispCorr, crispX = 0, boxPath, width, left, right, halfWidth, doQuartiles = series.doQuartiles !== false, pointWiskerLength, whiskerLength = series.options.whiskerLength;
              points.forEach(function(point) {
                var graphic = point.graphic, verb = graphic ? "animate" : "attr", shapeArgs = point.shapeArgs, boxAttr = {}, stemAttr = {}, whiskersAttr = {}, medianAttr = {}, color = point.color || series.color;
                if (typeof point.plotY !== "undefined") {
                  width = Math.round(shapeArgs.width);
                  left = Math.floor(shapeArgs.x);
                  right = left + width;
                  halfWidth = Math.round(width / 2);
                  q1Plot = Math.floor(doQuartiles ? point.q1Plot : point.lowPlot);
                  q3Plot = Math.floor(doQuartiles ? point.q3Plot : point.lowPlot);
                  highPlot = Math.floor(point.highPlot);
                  lowPlot = Math.floor(point.lowPlot);
                  if (!graphic) {
                    point.graphic = graphic = renderer.g("point").add(series.group);
                    point.stem = renderer.path().addClass("highcharts-boxplot-stem").add(graphic);
                    if (whiskerLength) {
                      point.whiskers = renderer.path().addClass("highcharts-boxplot-whisker").add(graphic);
                    }
                    if (doQuartiles) {
                      point.box = renderer.path(boxPath).addClass("highcharts-boxplot-box").add(graphic);
                    }
                    point.medianShape = renderer.path(medianPath).addClass("highcharts-boxplot-median").add(graphic);
                  }
                  if (!chart.styledMode) {
                    stemAttr.stroke = point.stemColor || options.stemColor || color;
                    stemAttr["stroke-width"] = pick(point.stemWidth, options.stemWidth, options.lineWidth);
                    stemAttr.dashstyle = point.stemDashStyle || options.stemDashStyle || options.dashStyle;
                    point.stem.attr(stemAttr);
                    if (whiskerLength) {
                      whiskersAttr.stroke = point.whiskerColor || options.whiskerColor || color;
                      whiskersAttr["stroke-width"] = pick(point.whiskerWidth, options.whiskerWidth, options.lineWidth);
                      whiskersAttr.dashstyle = point.whiskerDashStyle || options.whiskerDashStyle || options.dashStyle;
                      point.whiskers.attr(whiskersAttr);
                    }
                    if (doQuartiles) {
                      boxAttr.fill = point.fillColor || options.fillColor || color;
                      boxAttr.stroke = options.lineColor || color;
                      boxAttr["stroke-width"] = options.lineWidth || 0;
                      boxAttr.dashstyle = point.boxDashStyle || options.boxDashStyle || options.dashStyle;
                      point.box.attr(boxAttr);
                    }
                    medianAttr.stroke = point.medianColor || options.medianColor || color;
                    medianAttr["stroke-width"] = pick(point.medianWidth, options.medianWidth, options.lineWidth);
                    medianAttr.dashstyle = point.medianDashStyle || options.medianDashStyle || options.dashStyle;
                    point.medianShape.attr(medianAttr);
                  }
                  var d = void 0;
                  crispCorr = point.stem.strokeWidth() % 2 / 2;
                  crispX = left + halfWidth + crispCorr;
                  d = [
                    // stem up
                    ["M", crispX, q3Plot],
                    ["L", crispX, highPlot],
                    // stem down
                    ["M", crispX, q1Plot],
                    ["L", crispX, lowPlot]
                  ];
                  point.stem[verb]({ d });
                  if (doQuartiles) {
                    crispCorr = point.box.strokeWidth() % 2 / 2;
                    q1Plot = Math.floor(q1Plot) + crispCorr;
                    q3Plot = Math.floor(q3Plot) + crispCorr;
                    left += crispCorr;
                    right += crispCorr;
                    d = [
                      ["M", left, q3Plot],
                      ["L", left, q1Plot],
                      ["L", right, q1Plot],
                      ["L", right, q3Plot],
                      ["L", left, q3Plot],
                      ["Z"]
                    ];
                    point.box[verb]({ d });
                  }
                  if (whiskerLength) {
                    crispCorr = point.whiskers.strokeWidth() % 2 / 2;
                    highPlot = highPlot + crispCorr;
                    lowPlot = lowPlot + crispCorr;
                    pointWiskerLength = /%$/.test(whiskerLength) ? halfWidth * parseFloat(whiskerLength) / 100 : whiskerLength / 2;
                    d = [
                      // High whisker
                      ["M", crispX - pointWiskerLength, highPlot],
                      ["L", crispX + pointWiskerLength, highPlot],
                      // Low whisker
                      ["M", crispX - pointWiskerLength, lowPlot],
                      ["L", crispX + pointWiskerLength, lowPlot]
                    ];
                    point.whiskers[verb]({ d });
                  }
                  medianPlot = Math.round(point.medianPlot);
                  crispCorr = point.medianShape.strokeWidth() % 2 / 2;
                  medianPlot = medianPlot + crispCorr;
                  d = [
                    ["M", left, medianPlot],
                    ["L", right, medianPlot]
                  ];
                  point.medianShape[verb]({ d });
                }
              });
            };
            BoxPlotSeries2.prototype.toYData = function(point) {
              return [point.low, point.q1, point.median, point.q3, point.high];
            };
            BoxPlotSeries2.defaultOptions = merge(ColumnSeries.defaultOptions, {
              /**
               * @type {number|null}
               */
              threshold: null,
              tooltip: {
                pointFormat: '<span style="color:{point.color}">●</span> <b>{series.name}</b><br/>Maximum: {point.high}<br/>Upper quartile: {point.q3}<br/>Median: {point.median}<br/>Lower quartile: {point.q1}<br/>Minimum: {point.low}<br/>'
              },
              /**
               * The length of the whiskers, the horizontal lines marking low and
               * high values. It can be a numerical pixel value, or a percentage
               * value of the box width. Set `0` to disable whiskers.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         True by default
               *
               * @type    {number|string}
               * @since   3.0
               * @product highcharts
               */
              whiskerLength: "50%",
              /**
               * The fill color of the box.
               *
               * In styled mode, the fill color can be set with the
               * `.highcharts-boxplot-box` class.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               *
               * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @default #ffffff
               * @since   3.0
               * @product highcharts
               */
              fillColor: "#ffffff",
              /**
               * The width of the line surrounding the box. If any of
               * [stemWidth](#plotOptions.boxplot.stemWidth),
               * [medianWidth](#plotOptions.boxplot.medianWidth)
               * or [whiskerWidth](#plotOptions.boxplot.whiskerWidth) are `null`,
               * the lineWidth also applies to these lines.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/plotoptions/error-bar-styling/
               *         Error bar styling
               *
               * @since   3.0
               * @product highcharts
               */
              lineWidth: 1,
              /**
               * The color of the median line. If `undefined`, the general series
               * color applies.
               *
               * In styled mode, the median stroke width can be set with the
               * `.highcharts-boxplot-median` class.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/css/boxplot/
               *         Box plot in styled mode
               * @sample {highcharts} highcharts/plotoptions/error-bar-styling/
               *         Error bar styling
               *
               * @type      {Highcharts.ColorString|Highcharts.GradientColorObject}
               * @since     3.0
               * @product   highcharts
               * @apioption plotOptions.boxplot.medianColor
               */
              /**
               * The pixel width of the median line. If `null`, the
               * [lineWidth](#plotOptions.boxplot.lineWidth) is used.
               *
               * In styled mode, the median stroke width can be set with the
               * `.highcharts-boxplot-median` class.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/css/boxplot/
               *         Box plot in styled mode
               *
               * @type    {number|null}
               * @since   3.0
               * @product highcharts
               */
              medianWidth: 2,
              /*
              // States are not working and are removed from docs.
              // Refer to: #2340
              states: {
                  hover: {
                      brightness: -0.3
                  }
              },
              */
              /**
               * The color of the stem, the vertical line extending from the box to
               * the whiskers. If `undefined`, the series color is used.
               *
               * In styled mode, the stem stroke can be set with the
               * `.highcharts-boxplot-stem` class.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/css/boxplot/
               *         Box plot in styled mode
               * @sample {highcharts} highcharts/plotoptions/error-bar-styling/
               *         Error bar styling
               *
               * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @since     3.0
               * @product   highcharts
               * @apioption plotOptions.boxplot.stemColor
               */
              /**
               * The dash style of the box.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/css/boxplot/
               *         Box plot in styled mode
               *
               * @type      {Highcharts.DashStyleValue}
               * @default   Solid
               * @since 8.1.0
               * @product   highcharts
               * @apioption plotOptions.boxplot.boxDashStyle
               */
              /**
               * The dash style of the median.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/css/boxplot/
               *         Box plot in styled mode
               *
               * @type      {Highcharts.DashStyleValue}
               * @default   Solid
               * @since 8.1.0
               * @product   highcharts
               * @apioption plotOptions.boxplot.medianDashStyle
               */
              /**
               * The dash style of the stem, the vertical line extending from the
               * box to the whiskers.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/css/boxplot/
               *         Box plot in styled mode
               * @sample {highcharts} highcharts/plotoptions/error-bar-styling/
               *         Error bar styling
               *
               * @type      {Highcharts.DashStyleValue}
               * @default   Solid
               * @since     3.0
               * @product   highcharts
               * @apioption plotOptions.boxplot.stemDashStyle
               */
              /**
               * The dash style of the whiskers.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/css/boxplot/
               *         Box plot in styled mode
               *
               * @type      {Highcharts.DashStyleValue}
               * @default   Solid
               * @since 8.1.0
               * @product   highcharts
               * @apioption plotOptions.boxplot.whiskerDashStyle
               */
              /**
               * The width of the stem, the vertical line extending from the box to
               * the whiskers. If `undefined`, the width is inherited from the
               * [lineWidth](#plotOptions.boxplot.lineWidth) option.
               *
               * In styled mode, the stem stroke width can be set with the
               * `.highcharts-boxplot-stem` class.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/css/boxplot/
               *         Box plot in styled mode
               * @sample {highcharts} highcharts/plotoptions/error-bar-styling/
               *         Error bar styling
               *
               * @type      {number}
               * @since     3.0
               * @product   highcharts
               * @apioption plotOptions.boxplot.stemWidth
               */
              /**
               * @default   high
               * @apioption plotOptions.boxplot.colorKey
               */
              /**
               * The color of the whiskers, the horizontal lines marking low and high
               * values. When `undefined`, the general series color is used.
               *
               * In styled mode, the whisker stroke can be set with the
               * `.highcharts-boxplot-whisker` class .
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/css/boxplot/
               *         Box plot in styled mode
               *
               * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @since     3.0
               * @product   highcharts
               * @apioption plotOptions.boxplot.whiskerColor
               */
              /**
               * The line width of the whiskers, the horizontal lines marking low and
               * high values. When `undefined`, the general
               * [lineWidth](#plotOptions.boxplot.lineWidth) applies.
               *
               * In styled mode, the whisker stroke width can be set with the
               * `.highcharts-boxplot-whisker` class.
               *
               * @sample {highcharts} highcharts/plotoptions/box-plot-styling/
               *         Box plot styling
               * @sample {highcharts} highcharts/css/boxplot/
               *         Box plot in styled mode
               *
               * @since   3.0
               * @product highcharts
               */
              whiskerWidth: 2
            });
            return BoxPlotSeries2;
          })(ColumnSeries)
        );
        extend(BoxPlotSeries.prototype, {
          // array point configs are mapped to this
          pointArrayMap: ["low", "q1", "median", "q3", "high"],
          // defines the top of the tracker
          pointValKey: "high",
          // Disable data labels for box plot
          drawDataLabels: noop,
          setStackedPoints: noop
          // #3890
        });
        SeriesRegistry.registerSeriesType("boxplot", BoxPlotSeries);
        "";
        return BoxPlotSeries;
      });
      _registerModule(_modules, "Series/Bubble/BubbleLegendDefaults.js", [], function() {
        var BubbleLegendDefaults = {
          /**
               * The color of the ranges borders,
          can be also defined for an
               * individual range.
               *
               * @sample highcharts/bubble-legend/similartoseries/
               *         Similar look to the bubble series
               * @sample highcharts/bubble-legend/bordercolor/
               *         Individual bubble border color
               *
               * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               */
          borderColor: void 0,
          /**
               * The width of the ranges borders in pixels,
          can be also
               * defined for an individual range.
               */
          borderWidth: 2,
          /**
           * An additional class name to apply to the bubble legend'
           * circle graphical elements. This option does not replace
           * default class names of the graphical element.
           *
           * @sample {highcharts} highcharts/css/bubble-legend/
           *         Styling by CSS
           *
           * @type {string}
           */
          className: void 0,
          /**
               * The main color of the bubble legend. Applies to ranges,
          if
               * individual color is not defined.
               *
               * @sample highcharts/bubble-legend/similartoseries/
               *         Similar look to the bubble series
               * @sample highcharts/bubble-legend/color/
               *         Individual bubble color
               *
               * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               */
          color: void 0,
          /**
           * An additional class name to apply to the bubble legend's
           * connector graphical elements. This option does not replace
           * default class names of the graphical element.
           *
           * @sample {highcharts} highcharts/css/bubble-legend/
           *         Styling by CSS
           *
           * @type {string}
           */
          connectorClassName: void 0,
          /**
               * The color of the connector,
          can be also defined
               * for an individual range.
               *
               * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               */
          connectorColor: void 0,
          /**
               * The length of the connectors in pixels. If labels are
               * centered,
          the distance is reduced to 0.
               *
               * @sample highcharts/bubble-legend/connectorandlabels/
               *         Increased connector length
               */
          connectorDistance: 60,
          /**
           * The width of the connectors in pixels.
           *
           * @sample highcharts/bubble-legend/connectorandlabels/
           *         Increased connector width
           */
          connectorWidth: 1,
          /**
           * Enable or disable the bubble legend.
           */
          enabled: false,
          /**
           * Options for the bubble legend labels.
           */
          labels: {
            /**
             * An additional class name to apply to the bubble legend
             * label graphical elements. This option does not replace
             * default class names of the graphical element.
             *
             * @sample {highcharts} highcharts/css/bubble-legend/
             *         Styling by CSS
             *
             * @type {string}
             */
            className: void 0,
            /**
             * Whether to allow data labels to overlap.
             */
            allowOverlap: false,
            /**
             * A format string for the bubble legend labels. Available
             * variables are the same as for `formatter`.
             *
             * @sample highcharts/bubble-legend/format/
             *         Add a unit
             *
             * @type {string}
             */
            format: "",
            /**
             * Available `this` properties are:
             *
             * - `this.value`: The bubble value.
             *
             * - `this.radius`: The radius of the bubble range.
             *
             * - `this.center`: The center y position of the range.
             *
             * @type {Highcharts.FormatterCallbackFunction<Highcharts.BubbleLegendFormatterContextObject>}
             */
            formatter: void 0,
            /**
                     * The alignment of the labels compared to the bubble
                     * legend. Can be one of `left`,
            `center` or `right`.
                     *
                     * @sample highcharts/bubble-legend/connectorandlabels/
                     *         Labels on left
                     *
                     * @type {Highcharts.AlignValue}
                     */
            align: "right",
            /**
             * CSS styles for the labels.
             *
             * @type {Highcharts.CSSObject}
             */
            style: {
              /** @ignore-option */
              fontSize: "10px",
              /** @ignore-option */
              color: "#000000"
              /* Palette.neutralColor100 */
            },
            /**
             * The x position offset of the label relative to the
             * connector.
             */
            x: 0,
            /**
             * The y position offset of the label relative to the
             * connector.
             */
            y: 0
          },
          /**
               * Miximum bubble legend range size. If values for ranges are
               * not specified,
          the `minSize` and the `maxSize` are calculated
               * from bubble series.
               */
          maxSize: 60,
          /**
               * Minimum bubble legend range size. If values for ranges are
               * not specified,
          the `minSize` and the `maxSize` are calculated
               * from bubble series.
               */
          minSize: 10,
          /**
           * The position of the bubble legend in the legend.
           * @sample highcharts/bubble-legend/connectorandlabels/
           *         Bubble legend as last item in legend
           */
          legendIndex: 0,
          /**
           * Options for specific range. One range consists of bubble,
           * label and connector.
           *
           * @sample highcharts/bubble-legend/ranges/
           *         Manually defined ranges
           * @sample highcharts/bubble-legend/autoranges/
           *         Auto calculated ranges
           *
           * @type {Array<*>}
           */
          ranges: {
            /**
                     * Range size value,
            similar to bubble Z data.
                     * @type {number}
                     */
            value: void 0,
            /**
             * The color of the border for individual range.
             * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
             */
            borderColor: void 0,
            /**
             * The color of the bubble for individual range.
             * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
             */
            color: void 0,
            /**
             * The color of the connector for individual range.
             * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
             */
            connectorColor: void 0
          },
          /**
               * Whether the bubble legend range value should be represented
               * by the area or the width of the bubble. The default,
          area,
               * corresponds best to the human perception of the size of each
               * bubble.
               *
               * @sample highcharts/bubble-legend/ranges/
               *         Size by width
               *
               * @type {Highcharts.BubbleSizeByValue}
               */
          sizeBy: "area",
          /**
               * When this is true,
          the absolute value of z determines the
               * size of the bubble. This means that with the default
               * zThreshold of 0,
          a bubble of value -1 will have the same size
               * as a bubble of value 1,
          while a bubble of value 0 will have a
               * smaller size according to minSize.
               */
          sizeByAbsoluteValue: false,
          /**
           * Define the visual z index of the bubble legend.
           */
          zIndex: 1,
          /**
               * Ranges with with lower value than zThreshold,
          are skipped.
               */
          zThreshold: 0
        };
        return BubbleLegendDefaults;
      });
      _registerModule(_modules, "Series/Bubble/BubbleLegendItem.js", [_modules["Core/Color/Color.js"], _modules["Core/FormatUtilities.js"], _modules["Core/Globals.js"], _modules["Core/Utilities.js"]], function(Color, F, H, U) {
        var color = Color.parse;
        var noop = H.noop;
        var arrayMax = U.arrayMax, arrayMin = U.arrayMin, isNumber = U.isNumber, merge = U.merge, pick = U.pick, stableSort = U.stableSort;
        var BubbleLegendItem = (
          /** @class */
          (function() {
            function BubbleLegendItem2(options, legend) {
              this.chart = void 0;
              this.fontMetrics = void 0;
              this.legend = void 0;
              this.maxLabel = void 0;
              this.movementX = void 0;
              this.ranges = void 0;
              this.selected = void 0;
              this.visible = void 0;
              this.symbols = void 0;
              this.options = void 0;
              this.setState = noop;
              this.init(options, legend);
            }
            BubbleLegendItem2.prototype.init = function(options, legend) {
              this.options = options;
              this.visible = true;
              this.chart = legend.chart;
              this.legend = legend;
            };
            BubbleLegendItem2.prototype.addToLegend = function(items) {
              items.splice(this.options.legendIndex, 0, this);
            };
            BubbleLegendItem2.prototype.drawLegendSymbol = function(legend) {
              var chart = this.chart, itemDistance = pick(legend.options.itemDistance, 20), legendItem = this.legendItem || {}, options = this.options, ranges = options.ranges, connectorDistance = options.connectorDistance;
              var connectorSpace;
              this.fontMetrics = chart.renderer.fontMetrics(options.labels.style.fontSize);
              if (!ranges || !ranges.length || !isNumber(ranges[0].value)) {
                legend.options.bubbleLegend.autoRanges = true;
                return;
              }
              stableSort(ranges, function(a, b) {
                return b.value - a.value;
              });
              this.ranges = ranges;
              this.setOptions();
              this.render();
              var maxLabel = this.getMaxLabelSize(), radius = this.ranges[0].radius, size = radius * 2;
              connectorSpace = connectorDistance - radius + maxLabel.width;
              connectorSpace = connectorSpace > 0 ? connectorSpace : 0;
              this.maxLabel = maxLabel;
              this.movementX = options.labels.align === "left" ? connectorSpace : 0;
              legendItem.labelWidth = size + connectorSpace + itemDistance;
              legendItem.labelHeight = size + this.fontMetrics.h / 2;
            };
            BubbleLegendItem2.prototype.setOptions = function() {
              var ranges = this.ranges, options = this.options, series = this.chart.series[options.seriesIndex], baseline = this.legend.baseline, bubbleAttribs = {
                zIndex: options.zIndex,
                "stroke-width": options.borderWidth
              }, connectorAttribs = {
                zIndex: options.zIndex,
                "stroke-width": options.connectorWidth
              }, labelAttribs = {
                align: this.legend.options.rtl || options.labels.align === "left" ? "right" : "left",
                zIndex: options.zIndex
              }, fillOpacity = series.options.marker.fillOpacity, styledMode = this.chart.styledMode;
              ranges.forEach(function(range, i) {
                if (!styledMode) {
                  bubbleAttribs.stroke = pick(range.borderColor, options.borderColor, series.color);
                  bubbleAttribs.fill = pick(range.color, options.color, fillOpacity !== 1 ? color(series.color).setOpacity(fillOpacity).get("rgba") : series.color);
                  connectorAttribs.stroke = pick(range.connectorColor, options.connectorColor, series.color);
                }
                ranges[i].radius = this.getRangeRadius(range.value);
                ranges[i] = merge(ranges[i], {
                  center: ranges[0].radius - ranges[i].radius + baseline
                });
                if (!styledMode) {
                  merge(true, ranges[i], {
                    bubbleAttribs: merge(bubbleAttribs),
                    connectorAttribs: merge(connectorAttribs),
                    labelAttribs
                  });
                }
              }, this);
            };
            BubbleLegendItem2.prototype.getRangeRadius = function(value) {
              var options = this.options, seriesIndex = this.options.seriesIndex, bubbleSeries = this.chart.series[seriesIndex], zMax = options.ranges[0].value, zMin = options.ranges[options.ranges.length - 1].value, minSize = options.minSize, maxSize = options.maxSize;
              return bubbleSeries.getRadius.call(this, zMin, zMax, minSize, maxSize, value);
            };
            BubbleLegendItem2.prototype.render = function() {
              var legendItem = this.legendItem || {}, renderer = this.chart.renderer, zThreshold = this.options.zThreshold;
              if (!this.symbols) {
                this.symbols = {
                  connectors: [],
                  bubbleItems: [],
                  labels: []
                };
              }
              legendItem.symbol = renderer.g("bubble-legend");
              legendItem.label = renderer.g("bubble-legend-item");
              legendItem.symbol.translateX = 0;
              legendItem.symbol.translateY = 0;
              for (var _i = 0, _a = this.ranges; _i < _a.length; _i++) {
                var range = _a[_i];
                if (range.value >= zThreshold) {
                  this.renderRange(range);
                }
              }
              legendItem.symbol.add(legendItem.label);
              legendItem.label.add(legendItem.group);
              this.hideOverlappingLabels();
            };
            BubbleLegendItem2.prototype.renderRange = function(range) {
              var mainRange = this.ranges[0], legend = this.legend, options = this.options, labelsOptions = options.labels, chart = this.chart, bubbleSeries = chart.series[options.seriesIndex], renderer = chart.renderer, symbols = this.symbols, labels = symbols.labels, elementCenter = range.center, absoluteRadius = Math.abs(range.radius), connectorDistance = options.connectorDistance || 0, labelsAlign = labelsOptions.align, rtl = legend.options.rtl, borderWidth = options.borderWidth, connectorWidth = options.connectorWidth, posX = mainRange.radius || 0, posY = elementCenter - absoluteRadius - borderWidth / 2 + connectorWidth / 2, fontMetrics = this.fontMetrics, labelMovement = fontMetrics.f / 2 - (fontMetrics.h - fontMetrics.f) / 2, crispMovement = (posY % 1 ? 1 : 0.5) - (connectorWidth % 2 ? 0 : 0.5), styledMode = renderer.styledMode;
              var connectorLength = rtl || labelsAlign === "left" ? -connectorDistance : connectorDistance;
              if (labelsAlign === "center") {
                connectorLength = 0;
                options.connectorDistance = 0;
                range.labelAttribs.align = "center";
              }
              var labelY = posY + options.labels.y, labelX = posX + connectorLength + options.labels.x;
              symbols.bubbleItems.push(renderer.circle(posX, elementCenter + crispMovement, absoluteRadius).attr(styledMode ? {} : range.bubbleAttribs).addClass((styledMode ? "highcharts-color-" + bubbleSeries.colorIndex + " " : "") + "highcharts-bubble-legend-symbol " + (options.className || "")).add(this.legendItem.symbol));
              symbols.connectors.push(renderer.path(renderer.crispLine([
                ["M", posX, posY],
                ["L", posX + connectorLength, posY]
              ], options.connectorWidth)).attr(styledMode ? {} : range.connectorAttribs).addClass((styledMode ? "highcharts-color-" + this.options.seriesIndex + " " : "") + "highcharts-bubble-legend-connectors " + (options.connectorClassName || "")).add(this.legendItem.symbol));
              var label = renderer.text(
                this.formatLabel(range),
                labelX,
                labelY + labelMovement
              ).attr(styledMode ? {} : range.labelAttribs).css(styledMode ? {} : labelsOptions.style).addClass("highcharts-bubble-legend-labels " + (options.labels.className || "")).add(this.legendItem.symbol);
              labels.push(label);
              label.placed = true;
              label.alignAttr = {
                x: labelX,
                y: labelY + labelMovement
              };
            };
            BubbleLegendItem2.prototype.getMaxLabelSize = function() {
              var labels = this.symbols.labels;
              var maxLabel, labelSize;
              labels.forEach(function(label) {
                labelSize = label.getBBox(true);
                if (maxLabel) {
                  maxLabel = labelSize.width > maxLabel.width ? labelSize : maxLabel;
                } else {
                  maxLabel = labelSize;
                }
              });
              return maxLabel || {};
            };
            BubbleLegendItem2.prototype.formatLabel = function(range) {
              var options = this.options, formatter = options.labels.formatter, format = options.labels.format;
              var numberFormatter = this.chart.numberFormatter;
              return format ? F.format(format, range) : formatter ? formatter.call(range) : numberFormatter(range.value, 1);
            };
            BubbleLegendItem2.prototype.hideOverlappingLabels = function() {
              var chart = this.chart, allowOverlap = this.options.labels.allowOverlap, symbols = this.symbols;
              if (!allowOverlap && symbols) {
                chart.hideOverlappingLabels(symbols.labels);
                symbols.labels.forEach(function(label, index) {
                  if (!label.newOpacity) {
                    symbols.connectors[index].hide();
                  } else if (label.newOpacity !== label.oldOpacity) {
                    symbols.connectors[index].show();
                  }
                });
              }
            };
            BubbleLegendItem2.prototype.getRanges = function() {
              var bubbleLegend = this.legend.bubbleLegend, series = bubbleLegend.chart.series, rangesOptions = bubbleLegend.options.ranges;
              var ranges, zData, minZ = Number.MAX_VALUE, maxZ = -Number.MAX_VALUE;
              series.forEach(function(s) {
                if (s.isBubble && !s.ignoreSeries) {
                  zData = s.zData.filter(isNumber);
                  if (zData.length) {
                    minZ = pick(s.options.zMin, Math.min(minZ, Math.max(arrayMin(zData), s.options.displayNegative === false ? s.options.zThreshold : -Number.MAX_VALUE)));
                    maxZ = pick(s.options.zMax, Math.max(maxZ, arrayMax(zData)));
                  }
                }
              });
              if (minZ === maxZ) {
                ranges = [{ value: maxZ }];
              } else {
                ranges = [
                  { value: minZ },
                  { value: (minZ + maxZ) / 2 },
                  { value: maxZ, autoRanges: true }
                ];
              }
              if (rangesOptions.length && rangesOptions[0].radius) {
                ranges.reverse();
              }
              ranges.forEach(function(range, i) {
                if (rangesOptions && rangesOptions[i]) {
                  ranges[i] = merge(rangesOptions[i], range);
                }
              });
              return ranges;
            };
            BubbleLegendItem2.prototype.predictBubbleSizes = function() {
              var chart = this.chart, fontMetrics = this.fontMetrics, legendOptions = chart.legend.options, floating = legendOptions.floating, horizontal = legendOptions.layout === "horizontal", lastLineHeight = horizontal ? chart.legend.lastLineHeight : 0, plotSizeX = chart.plotSizeX, plotSizeY = chart.plotSizeY, bubbleSeries = chart.series[this.options.seriesIndex], pxSizes = bubbleSeries.getPxExtremes(), minSize = Math.ceil(pxSizes.minPxSize), maxPxSize = Math.ceil(pxSizes.maxPxSize), plotSize = Math.min(
                plotSizeY,
                plotSizeX
              );
              var calculatedSize, maxSize = bubbleSeries.options.maxSize;
              if (floating || !/%$/.test(maxSize)) {
                calculatedSize = maxPxSize;
              } else {
                maxSize = parseFloat(maxSize);
                calculatedSize = (plotSize + lastLineHeight - fontMetrics.h / 2) * maxSize / 100 / (maxSize / 100 + 1);
                if (horizontal && plotSizeY - calculatedSize >= plotSizeX || !horizontal && plotSizeX - calculatedSize >= plotSizeY) {
                  calculatedSize = maxPxSize;
                }
              }
              return [minSize, Math.ceil(calculatedSize)];
            };
            BubbleLegendItem2.prototype.updateRanges = function(min, max) {
              var bubbleLegendOptions = this.legend.options.bubbleLegend;
              bubbleLegendOptions.minSize = min;
              bubbleLegendOptions.maxSize = max;
              bubbleLegendOptions.ranges = this.getRanges();
            };
            BubbleLegendItem2.prototype.correctSizes = function() {
              var legend = this.legend, chart = this.chart, bubbleSeries = chart.series[this.options.seriesIndex], pxSizes = bubbleSeries.getPxExtremes(), bubbleSeriesSize = pxSizes.maxPxSize, bubbleLegendSize = this.options.maxSize;
              if (Math.abs(Math.ceil(bubbleSeriesSize) - bubbleLegendSize) > 1) {
                this.updateRanges(this.options.minSize, pxSizes.maxPxSize);
                legend.render();
              }
            };
            return BubbleLegendItem2;
          })()
        );
        "";
        return BubbleLegendItem;
      });
      _registerModule(_modules, "Series/Bubble/BubbleLegendComposition.js", [_modules["Series/Bubble/BubbleLegendDefaults.js"], _modules["Series/Bubble/BubbleLegendItem.js"], _modules["Core/Defaults.js"], _modules["Core/Utilities.js"]], function(BubbleLegendDefaults, BubbleLegendItem, D, U) {
        var setOptions = D.setOptions;
        var addEvent = U.addEvent, objectEach = U.objectEach, wrap = U.wrap;
        var composedClasses = [];
        function chartDrawChartBox(proceed, options, callback) {
          var chart = this, legend = chart.legend, bubbleSeries = getVisibleBubbleSeriesIndex(chart) >= 0;
          var bubbleLegendOptions, bubbleSizes, legendItem;
          if (legend && legend.options.enabled && legend.bubbleLegend && legend.options.bubbleLegend.autoRanges && bubbleSeries) {
            bubbleLegendOptions = legend.bubbleLegend.options;
            bubbleSizes = legend.bubbleLegend.predictBubbleSizes();
            legend.bubbleLegend.updateRanges(bubbleSizes[0], bubbleSizes[1]);
            if (!bubbleLegendOptions.placed) {
              legend.group.placed = false;
              legend.allItems.forEach(function(item) {
                legendItem = item.legendItem || {};
                if (legendItem.group) {
                  legendItem.group.translateY = null;
                }
              });
            }
            legend.render();
            chart.getMargins();
            chart.axes.forEach(function(axis) {
              if (axis.visible) {
                axis.render();
              }
              if (!bubbleLegendOptions.placed) {
                axis.setScale();
                axis.updateNames();
                objectEach(axis.ticks, function(tick) {
                  tick.isNew = true;
                  tick.isNewLabel = true;
                });
              }
            });
            bubbleLegendOptions.placed = true;
            chart.getMargins();
            proceed.call(chart, options, callback);
            legend.bubbleLegend.correctSizes();
            retranslateItems(legend, getLinesHeights(legend));
          } else {
            proceed.call(chart, options, callback);
            if (legend && legend.options.enabled && legend.bubbleLegend) {
              legend.render();
              retranslateItems(legend, getLinesHeights(legend));
            }
          }
        }
        function compose(ChartClass, LegendClass, SeriesClass) {
          if (composedClasses.indexOf(ChartClass) === -1) {
            composedClasses.push(ChartClass);
            setOptions({
              // Set default bubble legend options
              legend: {
                bubbleLegend: BubbleLegendDefaults
              }
            });
            wrap(ChartClass.prototype, "drawChartBox", chartDrawChartBox);
          }
          if (composedClasses.indexOf(LegendClass) === -1) {
            composedClasses.push(LegendClass);
            addEvent(LegendClass, "afterGetAllItems", onLegendAfterGetAllItems);
          }
          if (composedClasses.indexOf(SeriesClass) === -1) {
            composedClasses.push(SeriesClass);
            addEvent(SeriesClass, "legendItemClick", onSeriesLegendItemClick);
          }
        }
        function getVisibleBubbleSeriesIndex(chart) {
          var series = chart.series;
          var i = 0;
          while (i < series.length) {
            if (series[i] && series[i].isBubble && series[i].visible && series[i].zData.length) {
              return i;
            }
            i++;
          }
          return -1;
        }
        function getLinesHeights(legend) {
          var items = legend.allItems, lines = [], length = items.length;
          var lastLine, legendItem, legendItem2, i = 0, j = 0;
          for (i = 0; i < length; i++) {
            legendItem = items[i].legendItem || {};
            legendItem2 = (items[i + 1] || {}).legendItem || {};
            if (legendItem.labelHeight) {
              items[i].itemHeight = legendItem.labelHeight;
            }
            if (
              // Line break
              items[i] === items[length - 1] || legendItem.y !== legendItem2.y
            ) {
              lines.push({ height: 0 });
              lastLine = lines[lines.length - 1];
              for (j; j <= i; j++) {
                if (items[j].itemHeight > lastLine.height) {
                  lastLine.height = items[j].itemHeight;
                }
              }
              lastLine.step = i;
            }
          }
          return lines;
        }
        function onLegendAfterGetAllItems(e) {
          var legend = this, bubbleLegend = legend.bubbleLegend, legendOptions = legend.options, options = legendOptions.bubbleLegend, bubbleSeriesIndex = getVisibleBubbleSeriesIndex(legend.chart);
          if (bubbleLegend && bubbleLegend.ranges && bubbleLegend.ranges.length) {
            if (options.ranges.length) {
              options.autoRanges = !!options.ranges[0].autoRanges;
            }
            legend.destroyItem(bubbleLegend);
          }
          if (bubbleSeriesIndex >= 0 && legendOptions.enabled && options.enabled) {
            options.seriesIndex = bubbleSeriesIndex;
            legend.bubbleLegend = new BubbleLegendItem(options, legend);
            legend.bubbleLegend.addToLegend(e.allItems);
          }
        }
        function onSeriesLegendItemClick() {
          var series = this, chart = series.chart, visible = series.visible, legend = series.chart.legend;
          var status;
          if (legend && legend.bubbleLegend) {
            series.visible = !visible;
            series.ignoreSeries = visible;
            status = getVisibleBubbleSeriesIndex(chart) >= 0;
            if (legend.bubbleLegend.visible !== status) {
              legend.update({
                bubbleLegend: { enabled: status }
              });
              legend.bubbleLegend.visible = status;
            }
            series.visible = visible;
          }
        }
        function retranslateItems(legend, lines) {
          var items = legend.allItems, rtl = legend.options.rtl;
          var orgTranslateX, orgTranslateY, movementX, legendItem, actualLine = 0;
          items.forEach(function(item, index) {
            legendItem = item.legendItem || {};
            if (!legendItem.group) {
              return;
            }
            orgTranslateX = legendItem.group.translateX || 0;
            orgTranslateY = legendItem.y || 0;
            movementX = item.movementX;
            if (movementX || rtl && item.ranges) {
              movementX = rtl ? orgTranslateX - item.options.maxSize / 2 : orgTranslateX + movementX;
              legendItem.group.attr({ translateX: movementX });
            }
            if (index > lines[actualLine].step) {
              actualLine++;
            }
            legendItem.group.attr({
              translateY: Math.round(orgTranslateY + lines[actualLine].height / 2)
            });
            legendItem.y = orgTranslateY + lines[actualLine].height / 2;
          });
        }
        var BubbleLegendComposition = {
          compose
        };
        return BubbleLegendComposition;
      });
      _registerModule(_modules, "Series/Bubble/BubblePoint.js", [_modules["Core/Series/Point.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(Point, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var ScatterPoint = SeriesRegistry.seriesTypes.scatter.prototype.pointClass;
        var extend = U.extend;
        var BubblePoint = (
          /** @class */
          (function(_super) {
            __extends(BubblePoint2, _super);
            function BubblePoint2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.options = void 0;
              _this.series = void 0;
              return _this;
            }
            BubblePoint2.prototype.haloPath = function(size) {
              return Point.prototype.haloPath.call(
                this,
                // #6067
                size === 0 ? 0 : (this.marker ? this.marker.radius || 0 : 0) + size
              );
            };
            return BubblePoint2;
          })(ScatterPoint)
        );
        extend(BubblePoint.prototype, {
          ttBelow: false
        });
        return BubblePoint;
      });
      _registerModule(_modules, "Series/Bubble/BubbleSeries.js", [_modules["Series/Bubble/BubbleLegendComposition.js"], _modules["Series/Bubble/BubblePoint.js"], _modules["Core/Color/Color.js"], _modules["Core/Globals.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(BubbleLegendComposition, BubblePoint, Color, H, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var color = Color.parse;
        var noop = H.noop;
        var Series = SeriesRegistry.series, _a = SeriesRegistry.seriesTypes, columnProto = _a.column.prototype, ScatterSeries = _a.scatter;
        var addEvent = U.addEvent, arrayMax = U.arrayMax, arrayMin = U.arrayMin, clamp = U.clamp, extend = U.extend, isNumber = U.isNumber, merge = U.merge, pick = U.pick;
        var composedClasses = [];
        function axisBeforePadding() {
          var _this = this;
          var axisLength = this.len, chart = this.chart, isXAxis = this.isXAxis, dataKey = isXAxis ? "xData" : "yData", min = this.min, range = this.max - min;
          var pxMin = 0, pxMax = axisLength, transA = axisLength / range, hasActiveSeries;
          this.series.forEach(function(series) {
            if (series.bubblePadding && (series.visible || !chart.options.chart.ignoreHiddenSeries)) {
              _this.allowZoomOutside = true;
              hasActiveSeries = true;
              var data = series[dataKey];
              if (isXAxis) {
                (series.onPoint || series).getRadii(0, 0, series);
                if (series.onPoint) {
                  series.radii = series.onPoint.radii;
                }
              }
              if (range > 0) {
                var i = data.length;
                while (i--) {
                  if (isNumber(data[i]) && _this.dataMin <= data[i] && data[i] <= _this.max) {
                    var radius = series.radii && series.radii[i] || 0;
                    pxMin = Math.min((data[i] - min) * transA - radius, pxMin);
                    pxMax = Math.max((data[i] - min) * transA + radius, pxMax);
                  }
                }
              }
            }
          });
          if (hasActiveSeries && range > 0 && !this.logarithmic) {
            pxMax -= axisLength;
            transA *= (axisLength + Math.max(0, pxMin) - // #8901
            Math.min(pxMax, axisLength)) / axisLength;
            [
              ["min", "userMin", pxMin],
              ["max", "userMax", pxMax]
            ].forEach(function(keys) {
              if (typeof pick(_this.options[keys[0]], _this[keys[1]]) === "undefined") {
                _this[keys[0]] += keys[2] / transA;
              }
            });
          }
        }
        var BubbleSeries = (
          /** @class */
          (function(_super) {
            __extends(BubbleSeries2, _super);
            function BubbleSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.maxPxSize = void 0;
              _this.minPxSize = void 0;
              _this.options = void 0;
              _this.points = void 0;
              _this.radii = void 0;
              _this.yData = void 0;
              _this.zData = void 0;
              return _this;
            }
            BubbleSeries2.compose = function(AxisClass, ChartClass, LegendClass, SeriesClass) {
              BubbleLegendComposition.compose(ChartClass, LegendClass, SeriesClass);
              if (composedClasses.indexOf(AxisClass) === -1) {
                composedClasses.push(AxisClass);
                AxisClass.prototype.beforePadding = axisBeforePadding;
              }
            };
            BubbleSeries2.prototype.animate = function(init) {
              if (!init && this.points.length < this.options.animationLimit) {
                this.points.forEach(function(point) {
                  var graphic = point.graphic;
                  if (graphic && graphic.width) {
                    if (!this.hasRendered) {
                      graphic.attr({
                        x: point.plotX,
                        y: point.plotY,
                        width: 1,
                        height: 1
                      });
                    }
                    graphic.animate(this.markerAttribs(point), this.options.animation);
                  }
                }, this);
              }
            };
            BubbleSeries2.prototype.getRadii = function() {
              var _this = this;
              var zData = this.zData, yData = this.yData, radii = [];
              var len, i, value, zExtremes = this.chart.bubbleZExtremes;
              var _a2 = this.getPxExtremes(), minPxSize = _a2.minPxSize, maxPxSize = _a2.maxPxSize;
              if (!zExtremes) {
                var zMin_1 = Number.MAX_VALUE;
                var zMax_1 = -Number.MAX_VALUE;
                var valid_1;
                this.chart.series.forEach(function(otherSeries) {
                  if (otherSeries.bubblePadding && (otherSeries.visible || !_this.chart.options.chart.ignoreHiddenSeries)) {
                    var zExtremes_1 = (otherSeries.onPoint || otherSeries).getZExtremes();
                    if (zExtremes_1) {
                      zMin_1 = Math.min(zMin_1 || zExtremes_1.zMin, zExtremes_1.zMin);
                      zMax_1 = Math.max(zMax_1 || zExtremes_1.zMax, zExtremes_1.zMax);
                      valid_1 = true;
                    }
                  }
                });
                if (valid_1) {
                  zExtremes = { zMin: zMin_1, zMax: zMax_1 };
                  this.chart.bubbleZExtremes = zExtremes;
                } else {
                  zExtremes = { zMin: 0, zMax: 0 };
                }
              }
              for (i = 0, len = zData.length; i < len; i++) {
                value = zData[i];
                radii.push(this.getRadius(zExtremes.zMin, zExtremes.zMax, minPxSize, maxPxSize, value, yData && yData[i]));
              }
              this.radii = radii;
            };
            BubbleSeries2.prototype.getRadius = function(zMin, zMax, minSize, maxSize, value, yValue) {
              var options = this.options, sizeByArea = options.sizeBy !== "width", zThreshold = options.zThreshold;
              var zRange = zMax - zMin, pos = 0.5;
              if (yValue === null || value === null) {
                return null;
              }
              if (isNumber(value)) {
                if (options.sizeByAbsoluteValue) {
                  value = Math.abs(value - zThreshold);
                  zMax = zRange = Math.max(zMax - zThreshold, Math.abs(zMin - zThreshold));
                  zMin = 0;
                }
                if (value < zMin) {
                  return minSize / 2 - 1;
                }
                if (zRange > 0) {
                  pos = (value - zMin) / zRange;
                }
              }
              if (sizeByArea && pos >= 0) {
                pos = Math.sqrt(pos);
              }
              return Math.ceil(minSize + pos * (maxSize - minSize)) / 2;
            };
            BubbleSeries2.prototype.hasData = function() {
              return !!this.processedXData.length;
            };
            BubbleSeries2.prototype.pointAttribs = function(point, state) {
              var markerOptions = this.options.marker, fillOpacity = markerOptions.fillOpacity, attr = Series.prototype.pointAttribs.call(
                this,
                point,
                state
              );
              if (fillOpacity !== 1) {
                attr.fill = color(attr.fill).setOpacity(fillOpacity).get("rgba");
              }
              return attr;
            };
            BubbleSeries2.prototype.translate = function() {
              _super.prototype.translate.call(this);
              this.getRadii();
              this.translateBubble();
            };
            BubbleSeries2.prototype.translateBubble = function() {
              var _a2 = this, data = _a2.data, radii = _a2.radii;
              var minPxSize = this.getPxExtremes().minPxSize;
              var i = data.length;
              while (i--) {
                var point = data[i];
                var radius = radii ? radii[i] : 0;
                if (isNumber(radius) && radius >= minPxSize / 2) {
                  point.marker = extend(point.marker, {
                    radius,
                    width: 2 * radius,
                    height: 2 * radius
                  });
                  point.dlBox = {
                    x: point.plotX - radius,
                    y: point.plotY - radius,
                    width: 2 * radius,
                    height: 2 * radius
                  };
                } else {
                  point.shapeArgs = point.plotY = point.dlBox = void 0;
                  point.isInside = false;
                }
              }
            };
            BubbleSeries2.prototype.getPxExtremes = function() {
              var smallestSize = Math.min(
                this.chart.plotWidth,
                this.chart.plotHeight
              );
              var getPxSize = function(length) {
                var isPercent;
                if (typeof length === "string") {
                  isPercent = /%$/.test(length);
                  length = parseInt(length, 10);
                }
                return isPercent ? smallestSize * length / 100 : length;
              };
              var minPxSize = getPxSize(pick(this.options.minSize, 8));
              var maxPxSize = Math.max(
                getPxSize(pick(this.options.maxSize, "20%")),
                minPxSize
              );
              return { minPxSize, maxPxSize };
            };
            BubbleSeries2.prototype.getZExtremes = function() {
              var options = this.options, zData = (this.zData || []).filter(isNumber);
              if (zData.length) {
                var zMin = pick(
                  options.zMin,
                  clamp(
                    arrayMin(zData),
                    options.displayNegative === false ? options.zThreshold || 0 : -Number.MAX_VALUE,
                    Number.MAX_VALUE
                  )
                );
                var zMax = pick(
                  options.zMax,
                  arrayMax(zData)
                );
                if (isNumber(zMin) && isNumber(zMax)) {
                  return { zMin, zMax };
                }
              }
            };
            BubbleSeries2.defaultOptions = merge(ScatterSeries.defaultOptions, {
              dataLabels: {
                formatter: function() {
                  var numberFormatter = this.series.chart.numberFormatter;
                  var z = this.point.z;
                  return isNumber(z) ? numberFormatter(z, -1) : "";
                },
                inside: true,
                verticalAlign: "middle"
              },
              /**
               * If there are more points in the series than the `animationLimit`, the
               * animation won't run. Animation affects overall performance and
               * doesn't work well with heavy data series.
               *
               * @since 6.1.0
               */
              animationLimit: 250,
              /**
               * Whether to display negative sized bubbles. The threshold is given
               * by the [zThreshold](#plotOptions.bubble.zThreshold) option, and negative
               * bubbles can be visualized by setting
               * [negativeColor](#plotOptions.bubble.negativeColor).
               *
               * @sample {highcharts} highcharts/plotoptions/bubble-negative/
               *         Negative bubbles
               *
               * @type      {boolean}
               * @default   true
               * @since     3.0
               * @apioption plotOptions.bubble.displayNegative
               */
              /**
               * @extends   plotOptions.series.marker
               * @excluding enabled, enabledThreshold, height, radius, width
               */
              marker: {
                lineColor: null,
                lineWidth: 1,
                /**
                 * The fill opacity of the bubble markers.
                 */
                fillOpacity: 0.5,
                /**
                 * In bubble charts, the radius is overridden and determined based
                 * on the point's data value.
                 *
                 * @ignore-option
                 */
                radius: null,
                states: {
                  hover: {
                    radiusPlus: 0
                  }
                },
                /**
                 * A predefined shape or symbol for the marker. Possible values are
                 * "circle", "square", "diamond", "triangle" and "triangle-down".
                 *
                 * Additionally, the URL to a graphic can be given on the form
                 * `url(graphic.png)`. Note that for the image to be applied to
                 * exported charts, its URL needs to be accessible by the export
                 * server.
                 *
                 * Custom callbacks for symbol path generation can also be added to
                 * `Highcharts.SVGRenderer.prototype.symbols`. The callback is then
                 * used by its method name, as shown in the demo.
                 *
                 * @sample {highcharts} highcharts/plotoptions/bubble-symbol/
                 *         Bubble chart with various symbols
                 * @sample {highcharts} highcharts/plotoptions/series-marker-symbol/
                 *         General chart with predefined, graphic and custom markers
                 *
                 * @type  {Highcharts.SymbolKeyValue|string}
                 * @since 5.0.11
                 */
                symbol: "circle"
              },
              /**
               * Minimum bubble size. Bubbles will automatically size between the
               * `minSize` and `maxSize` to reflect the `z` value of each bubble.
               * Can be either pixels (when no unit is given), or a percentage of
               * the smallest one of the plot width and height.
               *
               * @sample {highcharts} highcharts/plotoptions/bubble-size/
               *         Bubble size
               *
               * @type    {number|string}
               * @since   3.0
               * @product highcharts highstock
               */
              minSize: 8,
              /**
               * Maximum bubble size. Bubbles will automatically size between the
               * `minSize` and `maxSize` to reflect the `z` value of each bubble.
               * Can be either pixels (when no unit is given), or a percentage of
               * the smallest one of the plot width and height.
               *
               * @sample {highcharts} highcharts/plotoptions/bubble-size/
               *         Bubble size
               *
               * @type    {number|string}
               * @since   3.0
               * @product highcharts highstock
               */
              maxSize: "20%",
              /**
               * When a point's Z value is below the
               * [zThreshold](#plotOptions.bubble.zThreshold)
               * setting, this color is used.
               *
               * @sample {highcharts} highcharts/plotoptions/bubble-negative/
               *         Negative bubbles
               *
               * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @since     3.0
               * @product   highcharts
               * @apioption plotOptions.bubble.negativeColor
               */
              /**
               * Whether the bubble's value should be represented by the area or the
               * width of the bubble. The default, `area`, corresponds best to the
               * human perception of the size of each bubble.
               *
               * @sample {highcharts} highcharts/plotoptions/bubble-sizeby/
               *         Comparison of area and size
               *
               * @type       {Highcharts.BubbleSizeByValue}
               * @default    area
               * @since      3.0.7
               * @apioption  plotOptions.bubble.sizeBy
               */
              /**
               * When this is true, the absolute value of z determines the size of
               * the bubble. This means that with the default `zThreshold` of 0, a
               * bubble of value -1 will have the same size as a bubble of value 1,
               * while a bubble of value 0 will have a smaller size according to
               * `minSize`.
               *
               * @sample    {highcharts} highcharts/plotoptions/bubble-sizebyabsolutevalue/
               *            Size by absolute value, various thresholds
               *
               * @type      {boolean}
               * @default   false
               * @since     4.1.9
               * @product   highcharts
               * @apioption plotOptions.bubble.sizeByAbsoluteValue
               */
              /**
               * When this is true, the series will not cause the Y axis to cross
               * the zero plane (or [threshold](#plotOptions.series.threshold) option)
               * unless the data actually crosses the plane.
               *
               * For example, if `softThreshold` is `false`, a series of 0, 1, 2,
               * 3 will make the Y axis show negative values according to the
               * `minPadding` option. If `softThreshold` is `true`, the Y axis starts
               * at 0.
               *
               * @since   4.1.9
               * @product highcharts
               */
              softThreshold: false,
              states: {
                hover: {
                  halo: {
                    size: 5
                  }
                }
              },
              tooltip: {
                pointFormat: "({point.x}, {point.y}), Size: {point.z}"
              },
              turboThreshold: 0,
              /**
               * The minimum for the Z value range. Defaults to the highest Z value
               * in the data.
               *
               * @see [zMin](#plotOptions.bubble.zMin)
               *
               * @sample {highcharts} highcharts/plotoptions/bubble-zmin-zmax/
               *         Z has a possible range of 0-100
               *
               * @type      {number}
               * @since     4.0.3
               * @product   highcharts
               * @apioption plotOptions.bubble.zMax
               */
              /**
               * @default   z
               * @apioption plotOptions.bubble.colorKey
               */
              /**
               * The minimum for the Z value range. Defaults to the lowest Z value
               * in the data.
               *
               * @see [zMax](#plotOptions.bubble.zMax)
               *
               * @sample {highcharts} highcharts/plotoptions/bubble-zmin-zmax/
               *         Z has a possible range of 0-100
               *
               * @type      {number}
               * @since     4.0.3
               * @product   highcharts
               * @apioption plotOptions.bubble.zMin
               */
              /**
               * When [displayNegative](#plotOptions.bubble.displayNegative) is `false`,
               * bubbles with lower Z values are skipped. When `displayNegative`
               * is `true` and a [negativeColor](#plotOptions.bubble.negativeColor)
               * is given, points with lower Z is colored.
               *
               * @sample {highcharts} highcharts/plotoptions/bubble-negative/
               *         Negative bubbles
               *
               * @since   3.0
               * @product highcharts
               */
              zThreshold: 0,
              zoneAxis: "z"
            });
            return BubbleSeries2;
          })(ScatterSeries)
        );
        extend(BubbleSeries.prototype, {
          alignDataLabel: columnProto.alignDataLabel,
          applyZones: noop,
          bubblePadding: true,
          buildKDTree: noop,
          directTouch: true,
          isBubble: true,
          pointArrayMap: ["y", "z"],
          pointClass: BubblePoint,
          parallelArrays: ["x", "y", "z"],
          trackerGroups: ["group", "dataLabelsGroup"],
          specialGroup: "group",
          zoneAxis: "z"
        });
        addEvent(BubbleSeries, "updatedData", function(e) {
          delete e.target.chart.bubbleZExtremes;
        });
        addEvent(BubbleSeries, "remove", function(e) {
          delete e.target.chart.bubbleZExtremes;
        });
        SeriesRegistry.registerSeriesType("bubble", BubbleSeries);
        "";
        "";
        return BubbleSeries;
      });
      _registerModule(_modules, "Series/ColumnRange/ColumnRangePoint.js", [_modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var _a = SeriesRegistry.seriesTypes, columnProto = _a.column.prototype.pointClass.prototype, AreaRangePoint = _a.arearange.prototype.pointClass;
        var extend = U.extend, isNumber = U.isNumber;
        var ColumnRangePoint = (
          /** @class */
          (function(_super) {
            __extends(ColumnRangePoint2, _super);
            function ColumnRangePoint2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.options = void 0;
              _this.series = void 0;
              return _this;
            }
            ColumnRangePoint2.prototype.isValid = function() {
              return isNumber(this.low);
            };
            return ColumnRangePoint2;
          })(AreaRangePoint)
        );
        extend(ColumnRangePoint.prototype, {
          setState: columnProto.setState
        });
        return ColumnRangePoint;
      });
      _registerModule(_modules, "Series/ColumnRange/ColumnRangeSeries.js", [_modules["Series/ColumnRange/ColumnRangePoint.js"], _modules["Core/Globals.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(ColumnRangePoint, H, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var noop = H.noop;
        var _a = SeriesRegistry.seriesTypes, AreaRangeSeries = _a.arearange, ColumnSeries = _a.column, columnProto = _a.column.prototype;
        var clamp = U.clamp, extend = U.extend, isNumber = U.isNumber, merge = U.merge, pick = U.pick;
        var columnRangeOptions = {
          /**
               * Extended data labels for range series types. Range series data labels
               * have no `x` and `y` options. Instead,
          they have `xLow`,
          `xHigh`,
               * `yLow` and `yHigh` options to allow the higher and lower data label
               * sets individually.
               *
               * @declare   Highcharts.SeriesAreaRangeDataLabelsOptionsObject
               * @extends   plotOptions.arearange.dataLabels
               * @since     2.3.0
               * @product   highcharts highstock
               * @apioption plotOptions.columnrange.dataLabels
               */
          pointRange: null,
          /** @ignore-option */
          marker: null,
          states: {
            hover: {
              /** @ignore-option */
              halo: false
            }
          }
        };
        var ColumnRangeSeries = (
          /** @class */
          (function(_super) {
            __extends(ColumnRangeSeries2, _super);
            function ColumnRangeSeries2() {
              return _super !== null && _super.apply(this, arguments) || this;
            }
            ColumnRangeSeries2.prototype.setOptions = function() {
              merge(true, arguments[0], { stacking: void 0 });
              return AreaRangeSeries.prototype.setOptions.apply(this, arguments);
            };
            ColumnRangeSeries2.prototype.translate = function() {
              var _this = this;
              var yAxis = this.yAxis, xAxis = this.xAxis, startAngleRad = xAxis.startAngleRad, chart = this.chart, isRadial = this.xAxis.isRadial, safeDistance = Math.max(
                chart.chartWidth,
                chart.chartHeight
              ) + 999;
              var height, heightDifference, start, plotHigh, y;
              function safeBounds(pixelPos) {
                return clamp(pixelPos, -safeDistance, safeDistance);
              }
              columnProto.translate.apply(this);
              this.points.forEach(function(point) {
                var shapeArgs = point.shapeArgs || {}, minPointLength = _this.options.minPointLength, plotY = point.plotY, plotHigh2 = yAxis.translate(point.high, 0, 1, 0, 1);
                if (isNumber(plotHigh2) && isNumber(plotY)) {
                  point.plotHigh = safeBounds(plotHigh2);
                  point.plotLow = safeBounds(plotY);
                  y = point.plotHigh;
                  height = pick(point.rectPlotY, point.plotY) - point.plotHigh;
                  if (Math.abs(height) < minPointLength) {
                    heightDifference = minPointLength - height;
                    height += heightDifference;
                    y -= heightDifference / 2;
                  } else if (height < 0) {
                    height *= -1;
                    y -= height;
                  }
                  if (isRadial && _this.polar) {
                    start = point.barX + startAngleRad;
                    point.shapeType = "arc";
                    point.shapeArgs = _this.polar.arc(y + height, y, start, start + point.pointWidth);
                  } else {
                    shapeArgs.height = height;
                    shapeArgs.y = y;
                    var _a2 = shapeArgs.x, x = _a2 === void 0 ? 0 : _a2, _b = shapeArgs.width, width = _b === void 0 ? 0 : _b;
                    point.tooltipPos = chart.inverted ? [
                      yAxis.len + yAxis.pos - chart.plotLeft - y - height / 2,
                      xAxis.len + xAxis.pos - chart.plotTop - x - width / 2,
                      height
                    ] : [
                      xAxis.left - chart.plotLeft + x + width / 2,
                      yAxis.pos - chart.plotTop + y + height / 2,
                      height
                    ];
                  }
                }
              });
            };
            ColumnRangeSeries2.prototype.pointAttribs = function() {
              return columnProto.pointAttribs.apply(this, arguments);
            };
            ColumnRangeSeries2.prototype.translate3dPoints = function() {
              return columnProto.translate3dPoints.apply(this, arguments);
            };
            ColumnRangeSeries2.prototype.translate3dShapes = function() {
              return columnProto.translate3dShapes.apply(this, arguments);
            };
            ColumnRangeSeries2.defaultOptions = merge(ColumnSeries.defaultOptions, AreaRangeSeries.defaultOptions, columnRangeOptions);
            return ColumnRangeSeries2;
          })(AreaRangeSeries)
        );
        extend(ColumnRangeSeries.prototype, {
          directTouch: true,
          pointClass: ColumnRangePoint,
          trackerGroups: ["group", "dataLabelsGroup"],
          adjustForMissingColumns: columnProto.adjustForMissingColumns,
          animate: columnProto.animate,
          crispCol: columnProto.crispCol,
          drawGraph: noop,
          drawPoints: columnProto.drawPoints,
          getSymbol: noop,
          drawTracker: columnProto.drawTracker,
          getColumnMetrics: columnProto.getColumnMetrics
          // pointAttribs: columnProto.pointAttribs,
          // polarArc: columnProto.polarArc
          // translate3dPoints: columnProto.translate3dPoints,
          // translate3dShapes: columnProto.translate3dShapes
        });
        SeriesRegistry.registerSeriesType("columnrange", ColumnRangeSeries);
        "";
        return ColumnRangeSeries;
      });
      _registerModule(_modules, "Series/ColumnPyramid/ColumnPyramidSeries.js", [_modules["Series/Column/ColumnSeries.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(ColumnSeries, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var colProto = ColumnSeries.prototype;
        var clamp = U.clamp, extend = U.extend, merge = U.merge, pick = U.pick;
        var ColumnPyramidSeries = (
          /** @class */
          (function(_super) {
            __extends(ColumnPyramidSeries2, _super);
            function ColumnPyramidSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.options = void 0;
              _this.points = void 0;
              return _this;
            }
            ColumnPyramidSeries2.prototype.translate = function() {
              var series = this, chart = series.chart, options = series.options, dense = series.dense = series.closestPointRange * series.xAxis.transA < 2, borderWidth = series.borderWidth = pick(
                options.borderWidth,
                dense ? 0 : 1
                // #3635
              ), yAxis = series.yAxis, threshold = options.threshold, translatedThreshold = series.translatedThreshold = yAxis.getThreshold(threshold), minPointLength = pick(options.minPointLength, 5), metrics = series.getColumnMetrics(), pointWidth = metrics.width, seriesBarW = series.barW = Math.max(pointWidth, 1 + 2 * borderWidth), pointXOffset = series.pointXOffset = metrics.offset;
              if (chart.inverted) {
                translatedThreshold -= 0.5;
              }
              if (options.pointPadding) {
                seriesBarW = Math.ceil(seriesBarW);
              }
              colProto.translate.apply(series);
              series.points.forEach(function(point) {
                var yBottom = pick(
                  point.yBottom,
                  translatedThreshold
                ), safeDistance = 999 + Math.abs(yBottom), plotY = clamp(
                  point.plotY,
                  -safeDistance,
                  yAxis.len + safeDistance
                ), barX = point.plotX + pointXOffset, barW = seriesBarW / 2, barY = Math.min(
                  plotY,
                  yBottom
                ), barH = Math.max(
                  plotY,
                  yBottom
                ) - barY, stackTotal, stackHeight, topPointY, topXwidth, bottomXwidth, invBarPos, x1, x2, x3, x4, y1, y2;
                point.barX = barX;
                point.pointWidth = pointWidth;
                point.tooltipPos = chart.inverted ? [
                  yAxis.len + yAxis.pos - chart.plotLeft - plotY,
                  series.xAxis.len - barX - barW,
                  barH
                ] : [
                  barX + barW,
                  plotY + yAxis.pos - chart.plotTop,
                  barH
                ];
                stackTotal = threshold + (point.total || point.y);
                if (options.stacking === "percent") {
                  stackTotal = threshold + (point.y < 0) ? -100 : 100;
                }
                topPointY = yAxis.toPixels(stackTotal, true);
                stackHeight = chart.plotHeight - topPointY - (chart.plotHeight - translatedThreshold);
                topXwidth = stackHeight ? barW * (barY - topPointY) / stackHeight : 0;
                bottomXwidth = stackHeight ? barW * (barY + barH - topPointY) / stackHeight : 0;
                x1 = barX - topXwidth + barW;
                x2 = barX + topXwidth + barW;
                x3 = barX + bottomXwidth + barW;
                x4 = barX - bottomXwidth + barW;
                y1 = barY - minPointLength;
                y2 = barY + barH;
                if (point.y < 0) {
                  y1 = barY;
                  y2 = barY + barH + minPointLength;
                }
                if (chart.inverted) {
                  invBarPos = yAxis.width - barY;
                  stackHeight = topPointY - (yAxis.width - translatedThreshold);
                  topXwidth = barW * (topPointY - invBarPos) / stackHeight;
                  bottomXwidth = barW * (topPointY - (invBarPos - barH)) / stackHeight;
                  x1 = barX + barW + topXwidth;
                  x2 = x1 - 2 * topXwidth;
                  x3 = barX - bottomXwidth + barW;
                  x4 = barX + bottomXwidth + barW;
                  y1 = barY;
                  y2 = barY + barH - minPointLength;
                  if (point.y < 0) {
                    y2 = barY + barH + minPointLength;
                  }
                }
                point.shapeType = "path";
                point.shapeArgs = {
                  // args for datalabels positioning
                  x: x1,
                  y: y1,
                  width: x2 - x1,
                  height: barH,
                  // path of pyramid
                  d: [
                    ["M", x1, y1],
                    ["L", x2, y1],
                    ["L", x3, y2],
                    ["L", x4, y2],
                    ["Z"]
                  ]
                };
              });
            };
            ColumnPyramidSeries2.defaultOptions = merge(ColumnSeries.defaultOptions, {
              // Nothing here
            });
            return ColumnPyramidSeries2;
          })(ColumnSeries)
        );
        SeriesRegistry.registerSeriesType("columnpyramid", ColumnPyramidSeries);
        "";
        return ColumnPyramidSeries;
      });
      _registerModule(_modules, "Series/ErrorBar/ErrorBarSeriesDefaults.js", [], function() {
        var ErrorBarSeriesDefaults = {
          /**
           * The main color of the bars. This can be overridden by
           * [stemColor](#plotOptions.errorbar.stemColor) and
           * [whiskerColor](#plotOptions.errorbar.whiskerColor) individually.
           *
           * @sample {highcharts} highcharts/plotoptions/error-bar-styling/
           *         Error bar styling
           *
           * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           * @default #000000
           * @since   3.0
           * @product highcharts
           */
          color: "#000000",
          grouping: false,
          /**
               * The parent series of the error bar. The default value links it to
               * the previous series. Otherwise,
          use the id of the parent series.
               *
               * @since   3.0
               * @product highcharts
               */
          linkedTo: ":previous",
          tooltip: {
            pointFormat: '<span style="color:{point.color}">●</span> {series.name}: <b>{point.low}</b> - <b>{point.high}</b><br/>'
          },
          /**
               * The line width of the whiskers,
          the horizontal lines marking
               * low and high values. When `null`,
          the general
               * [lineWidth](#plotOptions.errorbar.lineWidth) applies.
               *
               * @sample {highcharts} highcharts/plotoptions/error-bar-styling/
               *         Error bar styling
               *
               * @type    {number}
               * @since   3.0
               * @product highcharts
               */
          whiskerWidth: null
        };
        "";
        return ErrorBarSeriesDefaults;
      });
      _registerModule(_modules, "Series/ErrorBar/ErrorBarSeries.js", [_modules["Series/BoxPlot/BoxPlotSeries.js"], _modules["Series/Column/ColumnSeries.js"], _modules["Series/ErrorBar/ErrorBarSeriesDefaults.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(BoxPlotSeries, ColumnSeries, ErrorBarSeriesDefaults, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var AreaRangeSeries = SeriesRegistry.seriesTypes.arearange;
        var addEvent = U.addEvent, merge = U.merge, extend = U.extend;
        var ErrorBarSeries = (
          /** @class */
          (function(_super) {
            __extends(ErrorBarSeries2, _super);
            function ErrorBarSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.options = void 0;
              _this.points = void 0;
              return _this;
            }
            ErrorBarSeries2.prototype.getColumnMetrics = function() {
              return this.linkedParent && this.linkedParent.columnMetrics || ColumnSeries.prototype.getColumnMetrics.call(this);
            };
            ErrorBarSeries2.prototype.drawDataLabels = function() {
              var valKey = this.pointValKey;
              if (AreaRangeSeries) {
                AreaRangeSeries.prototype.drawDataLabels.call(this);
                this.data.forEach(function(point) {
                  point.y = point[valKey];
                });
              }
            };
            ErrorBarSeries2.prototype.toYData = function(point) {
              return [point.low, point.high];
            };
            ErrorBarSeries2.defaultOptions = merge(BoxPlotSeries.defaultOptions, ErrorBarSeriesDefaults);
            return ErrorBarSeries2;
          })(BoxPlotSeries)
        );
        addEvent(ErrorBarSeries, "afterTranslate", function() {
          this.points.forEach(function(point) {
            point.plotLow = point.plotY;
          });
        }, { order: 0 });
        extend(ErrorBarSeries.prototype, {
          // pointClass: ErrorBarPoint, // just a declaration
          pointArrayMap: ["low", "high"],
          pointValKey: "high",
          doQuartiles: false
        });
        SeriesRegistry.registerSeriesType("errorbar", ErrorBarSeries);
        return ErrorBarSeries;
      });
      _registerModule(_modules, "Series/Gauge/GaugePoint.js", [_modules["Core/Series/SeriesRegistry.js"]], function(SeriesRegistry) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var Point = SeriesRegistry.series.prototype.pointClass;
        var GaugePoint = (
          /** @class */
          (function(_super) {
            __extends(GaugePoint2, _super);
            function GaugePoint2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.options = void 0;
              _this.series = void 0;
              _this.shapeArgs = void 0;
              return _this;
            }
            GaugePoint2.prototype.setState = function(state) {
              this.state = state;
            };
            return GaugePoint2;
          })(Point)
        );
        return GaugePoint;
      });
      _registerModule(_modules, "Series/Gauge/GaugeSeries.js", [_modules["Series/Gauge/GaugePoint.js"], _modules["Core/Globals.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(GaugePoint, H, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var noop = H.noop;
        var Series = SeriesRegistry.series, ColumnSeries = SeriesRegistry.seriesTypes.column;
        var clamp = U.clamp, isNumber = U.isNumber, extend = U.extend, merge = U.merge, pick = U.pick, pInt = U.pInt;
        var GaugeSeries = (
          /** @class */
          (function(_super) {
            __extends(GaugeSeries2, _super);
            function GaugeSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.points = void 0;
              _this.options = void 0;
              _this.yAxis = void 0;
              return _this;
            }
            GaugeSeries2.prototype.translate = function() {
              var series = this, yAxis = series.yAxis, options = series.options, center = yAxis.center;
              series.generatePoints();
              series.points.forEach(function(point) {
                var dialOptions = merge(
                  options.dial,
                  point.dial
                ), radius = pInt(dialOptions.radius) * center[2] / 200, baseLength = pInt(dialOptions.baseLength) * radius / 100, rearLength = pInt(dialOptions.rearLength) * radius / 100, baseWidth = dialOptions.baseWidth, topWidth = dialOptions.topWidth;
                var overshoot = options.overshoot, rotation = yAxis.startAngleRad + yAxis.translate(
                  point.y,
                  void 0,
                  void 0,
                  void 0,
                  true
                );
                if (isNumber(overshoot) || options.wrap === false) {
                  overshoot = isNumber(overshoot) ? overshoot / 180 * Math.PI : 0;
                  rotation = clamp(rotation, yAxis.startAngleRad - overshoot, yAxis.endAngleRad + overshoot);
                }
                rotation = rotation * 180 / Math.PI;
                point.shapeType = "path";
                var d = dialOptions.path || [
                  ["M", -rearLength, -baseWidth / 2],
                  [
                    "L",
                    baseLength,
                    -baseWidth / 2
                  ],
                  [
                    "L",
                    radius,
                    -topWidth / 2
                  ],
                  [
                    "L",
                    radius,
                    topWidth / 2
                  ],
                  [
                    "L",
                    baseLength,
                    baseWidth / 2
                  ],
                  [
                    "L",
                    -rearLength,
                    baseWidth / 2
                  ],
                  ["Z"]
                ];
                point.shapeArgs = {
                  d,
                  translateX: center[0],
                  translateY: center[1],
                  rotation
                };
                point.plotX = center[0];
                point.plotY = center[1];
              });
            };
            GaugeSeries2.prototype.drawPoints = function() {
              var series = this, chart = series.chart, center = series.yAxis.center, pivot = series.pivot, options = series.options, pivotOptions = options.pivot, renderer = chart.renderer;
              series.points.forEach(function(point) {
                var graphic = point.graphic, shapeArgs = point.shapeArgs, d = shapeArgs.d, dialOptions = merge(
                  options.dial,
                  point.dial
                );
                if (graphic) {
                  graphic.animate(shapeArgs);
                  shapeArgs.d = d;
                } else {
                  point.graphic = renderer[point.shapeType](shapeArgs).attr({
                    // required by VML when animation is false
                    rotation: shapeArgs.rotation,
                    zIndex: 1
                  }).addClass("highcharts-dial").add(series.group);
                }
                if (!chart.styledMode) {
                  point.graphic[graphic ? "animate" : "attr"]({
                    stroke: dialOptions.borderColor,
                    "stroke-width": dialOptions.borderWidth,
                    fill: dialOptions.backgroundColor
                  });
                }
              });
              if (pivot) {
                pivot.animate({
                  translateX: center[0],
                  translateY: center[1]
                });
              } else if (pivotOptions) {
                series.pivot = renderer.circle(0, 0, pivotOptions.radius).attr({
                  zIndex: 2
                }).addClass("highcharts-pivot").translate(center[0], center[1]).add(series.group);
                if (!chart.styledMode) {
                  series.pivot.attr({
                    fill: pivotOptions.backgroundColor,
                    stroke: pivotOptions.borderColor,
                    "stroke-width": pivotOptions.borderWidth
                  });
                }
              }
            };
            GaugeSeries2.prototype.animate = function(init) {
              var series = this;
              if (!init) {
                series.points.forEach(function(point) {
                  var graphic = point.graphic;
                  if (graphic) {
                    graphic.attr({
                      rotation: series.yAxis.startAngleRad * 180 / Math.PI
                    });
                    graphic.animate({
                      rotation: point.shapeArgs.rotation
                    }, series.options.animation);
                  }
                });
              }
            };
            GaugeSeries2.prototype.render = function() {
              this.group = this.plotGroup("group", "series", this.visible ? "inherit" : "hidden", this.options.zIndex, this.chart.seriesGroup);
              Series.prototype.render.call(this);
              this.group.clip(this.chart.clipRect);
            };
            GaugeSeries2.prototype.setData = function(data, redraw) {
              Series.prototype.setData.call(this, data, false);
              this.processData();
              this.generatePoints();
              if (pick(redraw, true)) {
                this.chart.redraw();
              }
            };
            GaugeSeries2.prototype.hasData = function() {
              return !!this.points.length;
            };
            GaugeSeries2.defaultOptions = merge(Series.defaultOptions, {
              /**
               * When this option is `true`, the dial will wrap around the axes.
               * For instance, in a full-range gauge going from 0 to 360, a value
               * of 400 will point to 40\. When `wrap` is `false`, the dial stops
               * at 360.
               *
               * @see [overshoot](#plotOptions.gauge.overshoot)
               *
               * @type      {boolean}
               * @default   true
               * @since     3.0
               * @product   highcharts
               * @apioption plotOptions.gauge.wrap
               */
              /**
               * Data labels for the gauge. For gauges, the data labels are
               * enabled by default and shown in a bordered box below the point.
               *
               * @since   2.3.0
               * @product highcharts
               */
              dataLabels: {
                borderColor: "#cccccc",
                borderRadius: 3,
                borderWidth: 1,
                crop: false,
                defer: false,
                enabled: true,
                verticalAlign: "top",
                y: 15,
                zIndex: 2
              },
              /**
               * Options for the dial or arrow pointer of the gauge.
               *
               * In styled mode, the dial is styled with the
               * `.highcharts-gauge-series .highcharts-dial` rule.
               *
               * @sample {highcharts} highcharts/css/gauge/
               *         Styled mode
               *
               * @type    {*}
               * @since   2.3.0
               * @product highcharts
               */
              dial: {
                /**
                 * The background or fill color of the gauge's dial.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-dial/
                 *         Dial options demonstrated
                 *
                 * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
                 * @default   #000000
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.dial.backgroundColor
                 */
                backgroundColor: "#000000",
                /**
                 * The length of the dial's base part, relative to the total
                 * radius or length of the dial.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-dial/
                 *         Dial options demonstrated
                 *
                 * @type      {string}
                 * @default   70%
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.dial.baseLength
                 */
                baseLength: "70%",
                /**
                 * The pixel width of the base of the gauge dial. The base is
                 * the part closest to the pivot, defined by baseLength.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-dial/
                 *         Dial options demonstrated
                 *
                 * @type      {number}
                 * @default   3
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.dial.baseWidth
                 */
                baseWidth: 3,
                /**
                 * The border color or stroke of the gauge's dial. By default,
                 * the borderWidth is 0, so this must be set in addition to a
                 * custom border color.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-dial/
                 *         Dial options demonstrated
                 *
                 * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
                 * @default   #cccccc
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.dial.borderColor
                 */
                borderColor: "#cccccc",
                /**
                 * The width of the gauge dial border in pixels.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-dial/
                 *         Dial options demonstrated
                 *
                 * @type      {number}
                 * @default   0
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.dial.borderWidth
                 */
                borderWidth: 0,
                /**
                 * An array with an SVG path for the custom dial.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-path/
                 *         Dial options demonstrated
                 *
                 * @type      {Highcharts.SVGPathArray}
                 * @since 10.2.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.dial.path
                 */
                /**
                 * The radius or length of the dial, in percentages relative to
                 * the radius of the gauge itself.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-dial/
                 *         Dial options demonstrated
                 *
                 * @type      {string}
                 * @default   80%
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.dial.radius
                 */
                radius: "80%",
                /**
                 * The length of the dial's rear end, the part that extends out
                 * on the other side of the pivot. Relative to the dial's
                 * length.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-dial/
                 *         Dial options demonstrated
                 *
                 * @type      {string}
                 * @default   10%
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.dial.rearLength
                 */
                rearLength: "10%",
                /**
                 * The width of the top of the dial, closest to the perimeter.
                 * The pivot narrows in from the base to the top.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-dial/
                 *         Dial options demonstrated
                 *
                 * @type      {number}
                 * @default   1
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.dial.topWidth
                 */
                topWidth: 1
              },
              /**
               * Allow the dial to overshoot the end of the perimeter axis by
               * this many degrees. Say if the gauge axis goes from 0 to 60, a
               * value of 100, or 1000, will show 5 degrees beyond the end of the
               * axis when this option is set to 5.
               *
               * @see [wrap](#plotOptions.gauge.wrap)
               *
               * @sample {highcharts} highcharts/plotoptions/gauge-overshoot/
               *         Allow 5 degrees overshoot
               *
               * @type      {number}
               * @since     3.0.10
               * @product   highcharts
               * @apioption plotOptions.gauge.overshoot
               */
              /**
               * Options for the pivot or the center point of the gauge.
               *
               * In styled mode, the pivot is styled with the
               * `.highcharts-gauge-series .highcharts-pivot` rule.
               *
               * @sample {highcharts} highcharts/css/gauge/
               *         Styled mode
               *
               * @type    {*}
               * @since   2.3.0
               * @product highcharts
               */
              pivot: {
                /**
                 * The pixel radius of the pivot.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-pivot/
                 *         Pivot options demonstrated
                 *
                 * @type      {number}
                 * @default   5
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.pivot.radius
                 */
                radius: 5,
                /**
                 * The border or stroke width of the pivot.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-pivot/
                 *         Pivot options demonstrated
                 *
                 * @type      {number}
                 * @default   0
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.pivot.borderWidth
                 */
                borderWidth: 0,
                /**
                 * The border or stroke color of the pivot. In able to change
                 * this, the borderWidth must also be set to something other
                 * than the default 0.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-pivot/
                 *         Pivot options demonstrated
                 *
                 * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
                 * @default   #cccccc
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.pivot.borderColor
                 */
                borderColor: "#cccccc",
                /**
                 * The background color or fill of the pivot.
                 *
                 * @sample {highcharts} highcharts/plotoptions/gauge-pivot/
                 *         Pivot options demonstrated
                 *
                 * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
                 * @default   #000000
                 * @since     2.3.0
                 * @product   highcharts
                 * @apioption plotOptions.gauge.pivot.backgroundColor
                 */
                backgroundColor: "#000000"
                /* Palette.neutralColor100 */
              },
              tooltip: {
                headerFormat: ""
              },
              /**
               * Whether to display this particular series or series type in the
               * legend. Defaults to false for gauge series.
               *
               * @since   2.3.0
               * @product highcharts
               */
              showInLegend: false
              // Prototype members
            });
            return GaugeSeries2;
          })(Series)
        );
        extend(GaugeSeries.prototype, {
          // chart.angular will be set to true when a gauge series is present,
          // and this will be used on the axes
          angular: true,
          directTouch: true,
          drawGraph: noop,
          drawTracker: ColumnSeries.prototype.drawTracker,
          fixedBox: true,
          forceDL: true,
          noSharedTooltip: true,
          pointClass: GaugePoint,
          trackerGroups: ["group", "dataLabelsGroup"]
        });
        SeriesRegistry.registerSeriesType("gauge", GaugeSeries);
        "";
        return GaugeSeries;
      });
      _registerModule(_modules, "Series/DragNodesComposition.js", [_modules["Core/Utilities.js"]], function(U) {
        var addEvent = U.addEvent;
        var composedClasses = [];
        function compose(ChartClass) {
          if (composedClasses.indexOf(ChartClass) === -1) {
            composedClasses.push(ChartClass);
            addEvent(ChartClass, "load", onChartLoad);
          }
        }
        function onChartLoad() {
          var chart = this;
          var mousedownUnbinder, mousemoveUnbinder, mouseupUnbinder;
          if (chart.container) {
            mousedownUnbinder = addEvent(chart.container, "mousedown", function(event) {
              var point = chart.hoverPoint;
              if (point && point.series && point.series.hasDraggableNodes && point.series.options.draggable) {
                point.series.onMouseDown(point, event);
                mousemoveUnbinder = addEvent(chart.container, "mousemove", function(e) {
                  return point && point.series && point.series.onMouseMove(point, e);
                });
                mouseupUnbinder = addEvent(chart.container.ownerDocument, "mouseup", function(e) {
                  mousemoveUnbinder();
                  mouseupUnbinder();
                  return point && point.series && point.series.onMouseUp(point, e);
                });
              }
            });
          }
          addEvent(chart, "destroy", function() {
            mousedownUnbinder();
          });
        }
        function onMouseDown(point, event) {
          var normalizedEvent = this.chart.pointer.normalize(event);
          point.fixedPosition = {
            chartX: normalizedEvent.chartX,
            chartY: normalizedEvent.chartY,
            plotX: point.plotX,
            plotY: point.plotY
          };
          point.inDragMode = true;
        }
        function onMouseMove(point, event) {
          if (point.fixedPosition && point.inDragMode) {
            var series = this, chart = series.chart, normalizedEvent = chart.pointer.normalize(event), diffX = point.fixedPosition.chartX - normalizedEvent.chartX, diffY = point.fixedPosition.chartY - normalizedEvent.chartY, graphLayoutsLookup = chart.graphLayoutsLookup;
            var newPlotX = void 0, newPlotY = void 0;
            if (Math.abs(diffX) > 5 || Math.abs(diffY) > 5) {
              newPlotX = point.fixedPosition.plotX - diffX;
              newPlotY = point.fixedPosition.plotY - diffY;
              if (chart.isInsidePlot(newPlotX, newPlotY)) {
                point.plotX = newPlotX;
                point.plotY = newPlotY;
                point.hasDragged = true;
                this.redrawHalo(point);
                graphLayoutsLookup.forEach(function(layout) {
                  layout.restartSimulation();
                });
              }
            }
          }
        }
        function onMouseUp(point, _event) {
          if (point.fixedPosition) {
            if (point.hasDragged) {
              if (this.layout.enableSimulation) {
                this.layout.start();
              } else {
                this.chart.redraw();
              }
            }
            point.inDragMode = point.hasDragged = false;
            if (!this.options.fixedDraggable) {
              delete point.fixedPosition;
            }
          }
        }
        function redrawHalo(point) {
          if (point && this.halo) {
            this.halo.attr({
              d: point.haloPath(this.options.states.hover.halo.size)
            });
          }
        }
        var DragNodesComposition = {
          compose,
          onMouseDown,
          onMouseMove,
          onMouseUp,
          redrawHalo
        };
        return DragNodesComposition;
      });
      _registerModule(_modules, "Series/GraphLayoutComposition.js", [_modules["Core/Animation/AnimationUtilities.js"], _modules["Core/Utilities.js"]], function(A, U) {
        var setAnimation = A.setAnimation;
        var addEvent = U.addEvent;
        var composedClasses = [];
        var integrations = {};
        var layouts = {};
        function compose(ChartClass) {
          if (composedClasses.indexOf(ChartClass)) {
            composedClasses.push(ChartClass);
            addEvent(ChartClass, "afterPrint", onChartAfterPrint);
            addEvent(ChartClass, "beforePrint", onChartBeforePrint);
            addEvent(ChartClass, "predraw", onChartPredraw);
            addEvent(ChartClass, "render", onChartRender);
          }
        }
        function onChartAfterPrint() {
          if (this.graphLayoutsLookup) {
            this.graphLayoutsLookup.forEach(function(layout) {
              layout.updateSimulation();
            });
            this.redraw();
          }
        }
        function onChartBeforePrint() {
          if (this.graphLayoutsLookup) {
            this.graphLayoutsLookup.forEach(function(layout) {
              layout.updateSimulation(false);
            });
            this.redraw();
          }
        }
        function onChartPredraw() {
          if (this.graphLayoutsLookup) {
            this.graphLayoutsLookup.forEach(function(layout) {
              layout.stop();
            });
          }
        }
        function onChartRender() {
          var systemsStable, afterRender = false;
          var layoutStep = function(layout) {
            if (layout.maxIterations-- && isFinite(layout.temperature) && !layout.isStable() && !layout.enableSimulation) {
              if (layout.beforeStep) {
                layout.beforeStep();
              }
              layout.step();
              systemsStable = false;
              afterRender = true;
            }
          };
          if (this.graphLayoutsLookup) {
            setAnimation(false, this);
            this.graphLayoutsLookup.forEach(function(layout) {
              return layout.start();
            });
            while (!systemsStable) {
              systemsStable = true;
              this.graphLayoutsLookup.forEach(layoutStep);
            }
            if (afterRender) {
              this.series.forEach(function(series) {
                if (series && series.layout) {
                  series.render();
                }
              });
            }
          }
        }
        var GraphLayoutComposition = {
          compose,
          integrations,
          layouts
        };
        return GraphLayoutComposition;
      });
      _registerModule(_modules, "Series/PackedBubble/PackedBubblePoint.js", [_modules["Core/Chart/Chart.js"], _modules["Core/Series/Point.js"], _modules["Core/Series/SeriesRegistry.js"]], function(Chart, Point, SeriesRegistry) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var BubblePoint = SeriesRegistry.seriesTypes.bubble.prototype.pointClass;
        var PackedBubblePoint = (
          /** @class */
          (function(_super) {
            __extends(PackedBubblePoint2, _super);
            function PackedBubblePoint2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.degree = NaN;
              _this.mass = NaN;
              _this.radius = NaN;
              _this.options = void 0;
              _this.series = void 0;
              _this.value = null;
              return _this;
            }
            PackedBubblePoint2.prototype.destroy = function() {
              if (this.series.layout) {
                this.series.layout.removeElementFromCollection(this, this.series.layout.nodes);
              }
              return Point.prototype.destroy.apply(this, arguments);
            };
            PackedBubblePoint2.prototype.firePointEvent = function() {
              var point = this, series = this.series, seriesOptions = series.options;
              if (this.isParentNode && seriesOptions.parentNode) {
                var temp = seriesOptions.allowPointSelect;
                seriesOptions.allowPointSelect = seriesOptions.parentNode.allowPointSelect;
                Point.prototype.firePointEvent.apply(this, arguments);
                seriesOptions.allowPointSelect = temp;
              } else {
                Point.prototype.firePointEvent.apply(this, arguments);
              }
            };
            PackedBubblePoint2.prototype.select = function() {
              var point = this, series = this.series, chart = series.chart;
              if (point.isParentNode) {
                chart.getSelectedPoints = chart.getSelectedParentNodes;
                Point.prototype.select.apply(this, arguments);
                chart.getSelectedPoints = Chart.prototype.getSelectedPoints;
              } else {
                Point.prototype.select.apply(this, arguments);
              }
            };
            return PackedBubblePoint2;
          })(BubblePoint)
        );
        return PackedBubblePoint;
      });
      _registerModule(_modules, "Series/PackedBubble/PackedBubbleSeriesDefaults.js", [_modules["Core/Utilities.js"]], function(U) {
        var isNumber = U.isNumber;
        var PackedBubbleSeriesDefaults = {
          /**
               * Minimum bubble size. Bubbles will automatically size between the
               * `minSize` and `maxSize` to reflect the value of each bubble.
               * Can be either pixels (when no unit is given),
          or a percentage of
               * the smallest one of the plot width and height,
          divided by the square
               * root of total number of points.
               *
               * @sample highcharts/plotoptions/bubble-size/
               *         Bubble size
               *
               * @type {number|string}
               *
               * @private
               */
          minSize: "10%",
          /**
               * Maximum bubble size. Bubbles will automatically size between the
               * `minSize` and `maxSize` to reflect the value of each bubble.
               * Can be either pixels (when no unit is given),
          or a percentage of
               * the smallest one of the plot width and height,
          divided by the square
               * root of total number of points.
               *
               * @sample highcharts/plotoptions/bubble-size/
               *         Bubble size
               *
               * @type {number|string}
               *
               * @private
               */
          maxSize: "50%",
          sizeBy: "area",
          zoneAxis: "y",
          crisp: false,
          tooltip: {
            pointFormat: "Value: {point.value}"
          },
          /**
           * Flag to determine if nodes are draggable or not. Available for
           * graph with useSimulation set to true only.
           *
           * @since 7.1.0
           *
           * @private
           */
          draggable: true,
          /**
               * An option is giving a possibility to choose between using simulation
               * for calculating bubble positions. These reflects in both animation
               * and final position of bubbles. Simulation is also adding options to
               * the series graph based on used layout. In case of big data sets,
          with
               * any performance issues,
          it is possible to disable animation and pack
               * bubble in a simple circular way.
               *
               * @sample highcharts/series-packedbubble/spiral/
               *         useSimulation set to false
               *
               * @since 7.1.0
               *
               * @private
               */
          useSimulation: true,
          /**
           * Series options for parent nodes.
           *
           * @since 8.1.1
           *
           * @private
           */
          parentNode: {
            /**
             * Allow this series' parent nodes to be selected
             * by clicking on the graph.
             *
             * @since 8.1.1
             */
            allowPointSelect: false
          },
          /**
          /**
           *
           * @declare Highcharts.SeriesPackedBubbleDataLabelsOptionsObject
           *
           * @private
           */
          dataLabels: {
            /**
                     * The
                     * [format string](https://www.highcharts.com/docs/chart-concepts/labels-and-string-formatting)
                     * specifying what to show for _node_ in the networkgraph. In v7.0
                     * defaults to `{key}`,
            since v7.1 defaults to `undefined` and
                     * `formatter` is used instead.
                     *
                     * @type      {string}
                     * @since     7.0.0
                     * @apioption plotOptions.packedbubble.dataLabels.format
                     */
            // eslint-disable-next-line valid-jsdoc
            /**
                     * Callback JavaScript function to format the data label for a node.
                     * Note that if a `format` is defined,
            the format takes precedence
                     * and the formatter is ignored.
                     *
                     * @type  {Highcharts.SeriesPackedBubbleDataLabelsFormatterCallbackFunction}
                     * @since 7.0.0
                     */
            formatter: function() {
              var numberFormatter = this.series.chart.numberFormatter;
              var value = this.point.value;
              return isNumber(value) ? numberFormatter(value, -1) : "";
            },
            /**
             * @type      {string}
             * @since     7.1.0
             * @apioption plotOptions.packedbubble.dataLabels.parentNodeFormat
             */
            // eslint-disable-next-line valid-jsdoc
            /**
             * @type  {Highcharts.SeriesPackedBubbleDataLabelsFormatterCallbackFunction}
             * @since 7.1.0
             */
            parentNodeFormatter: function() {
              return this.name;
            },
            /**
             * @sample {highcharts} highcharts/series-packedbubble/packed-dashboard
             *         Dashboard with dataLabels on parentNodes
             *
             * @declare Highcharts.SeriesPackedBubbleDataLabelsTextPathOptionsObject
             * @since   7.1.0
             */
            parentNodeTextPath: {
              /**
               * Presentation attributes for the text path.
               *
               * @type      {Highcharts.SVGAttributes}
               * @since     7.1.0
               * @apioption plotOptions.packedbubble.dataLabels.attributes
               */
              /**
               * Enable or disable `textPath` option for link's or marker's
               * data labels.
               *
               * @since 7.1.0
               */
              enabled: true
            },
            /**
             * Options for a _node_ label text which should follow marker's
             * shape.
             *
             * **Note:** Only SVG-based renderer supports this option.
             *
             * @extends   plotOptions.series.dataLabels.textPath
             * @apioption plotOptions.packedbubble.dataLabels.textPath
             */
            padding: 0,
            style: {
              transition: "opacity 2000ms"
            }
          },
          /**
           * Options for layout algorithm when simulation is enabled. Inside there
           * are options to change the speed, padding, initial bubbles positions
           * and more.
           *
           * @extends   plotOptions.networkgraph.layoutAlgorithm
           * @excluding approximation, attractiveForce, repulsiveForce, theta
           * @since     7.1.0
           *
           * @private
           */
          layoutAlgorithm: {
            /**
             * Initial layout algorithm for positioning nodes. Can be one of
             * the built-in options ("circle", "random") or a function where
             * positions should be set on each node (`this.nodes`) as
             * `node.plotX` and `node.plotY`.
             *
             * @sample highcharts/series-networkgraph/initial-positions/
             *         Initial positions with callback
             *
             * @type {"circle"|"random"|Function}
             */
            initialPositions: "circle",
            /**
             * @sample highcharts/series-packedbubble/initial-radius/
             *         Initial radius set to 200
             *
             * @extends   plotOptions.networkgraph.layoutAlgorithm.initialPositionRadius
             * @excluding states
             */
            initialPositionRadius: 20,
            /**
             * The distance between two bubbles, when the algorithm starts to
             * treat two bubbles as overlapping. The `bubblePadding` is also the
             * expected distance between all the bubbles on simulation end.
             */
            bubblePadding: 5,
            /**
             * Whether bubbles should interact with their parentNode to keep
             * them inside.
             */
            parentNodeLimit: false,
            /**
             * Whether series should interact with each other or not. When
             * `parentNodeLimit` is set to true, thi option should be set to
             * false to avoid sticking points in wrong series parentNode.
             */
            seriesInteraction: true,
            /**
             * In case of split series, this option allows user to drag and
             * drop points between series, for changing point related series.
             *
             * @sample highcharts/series-packedbubble/packed-dashboard/
             *         Example of drag'n drop bubbles for bubble kanban
             */
            dragBetweenSeries: false,
            /**
             * Layout algorithm options for parent nodes.
             *
             * @extends   plotOptions.networkgraph.layoutAlgorithm
             * @excluding approximation, attractiveForce, enableSimulation,
             *            repulsiveForce, theta
             */
            parentNodeOptions: {
              maxIterations: 400,
              gravitationalConstant: 0.03,
              maxSpeed: 50,
              initialPositionRadius: 100,
              seriesInteraction: true,
              /**
               * Styling options for parentNodes markers. Similar to
               * line.marker options.
               *
               * @sample highcharts/series-packedbubble/parentnode-style/
               *         Bubble size
               *
               * @extends   plotOptions.series.marker
               * @excluding states
               */
              marker: {
                fillColor: null,
                fillOpacity: 1,
                lineWidth: null,
                lineColor: null,
                symbol: "circle"
              }
            },
            enableSimulation: true,
            /**
             * Type of the algorithm used when positioning bubbles.
             * @ignore-option
             */
            type: "packedbubble",
            /**
             * Integration type. Integration determines how forces are applied
             * on particles. The `packedbubble` integration is based on
             * the networkgraph `verlet` integration, where the new position
             * is based on a previous position without velocity:
             * `newPosition += previousPosition - newPosition`.
             *
             * @sample highcharts/series-networkgraph/forces/
             *
             * @ignore-option
             */
            integration: "packedbubble",
            maxIterations: 1e3,
            /**
             * Whether to split series into individual groups or to mix all
             * series together.
             *
             * @since   7.1.0
             * @default false
             */
            splitSeries: false,
            /**
             * Max speed that node can get in one iteration. In terms of
             * simulation, it's a maximum translation (in pixels) that a node
             * can move (in both, x and y, dimensions). While `friction` is
             * applied on all nodes, max speed is applied only for nodes that
             * move very fast, for example small or disconnected ones.
             *
             * @see [layoutAlgorithm.integration](#series.networkgraph.layoutAlgorithm.integration)
             *
             * @see [layoutAlgorithm.friction](#series.networkgraph.layoutAlgorithm.friction)
             */
            maxSpeed: 5,
            gravitationalConstant: 0.01,
            friction: -0.981
          }
        };
        "";
        return PackedBubbleSeriesDefaults;
      });
      _registerModule(_modules, "Series/Networkgraph/VerletIntegration.js", [], function() {
        function attractive(link, force, distanceXY) {
          var massFactor = link.getMass(), translatedX = -distanceXY.x * force * this.diffTemperature, translatedY = -distanceXY.y * force * this.diffTemperature;
          if (!link.fromNode.fixedPosition) {
            link.fromNode.plotX -= translatedX * massFactor.fromNode / link.fromNode.degree;
            link.fromNode.plotY -= translatedY * massFactor.fromNode / link.fromNode.degree;
          }
          if (!link.toNode.fixedPosition) {
            link.toNode.plotX += translatedX * massFactor.toNode / link.toNode.degree;
            link.toNode.plotY += translatedY * massFactor.toNode / link.toNode.degree;
          }
        }
        function attractiveForceFunction(d, k) {
          return (k - d) / d;
        }
        function barycenter() {
          var gravitationalConstant = this.options.gravitationalConstant, xFactor = this.barycenter.xFactor, yFactor = this.barycenter.yFactor;
          xFactor = (xFactor - (this.box.left + this.box.width) / 2) * gravitationalConstant;
          yFactor = (yFactor - (this.box.top + this.box.height) / 2) * gravitationalConstant;
          this.nodes.forEach(function(node) {
            if (!node.fixedPosition) {
              node.plotX -= xFactor / node.mass / node.degree;
              node.plotY -= yFactor / node.mass / node.degree;
            }
          });
        }
        function getK(layout) {
          return Math.pow(layout.box.width * layout.box.height / layout.nodes.length, 0.5);
        }
        function integrate(layout, node) {
          var friction = -layout.options.friction, maxSpeed = layout.options.maxSpeed, prevX = node.prevX, prevY = node.prevY, diffX = (node.plotX + node.dispX - prevX) * friction, diffY = (node.plotY + node.dispY - prevY) * friction, abs = Math.abs, signX = abs(diffX) / (diffX || 1), signY = abs(diffY) / (diffY || 1);
          diffX = signX * Math.min(maxSpeed, Math.abs(diffX));
          diffY = signY * Math.min(maxSpeed, Math.abs(diffY));
          node.prevX = node.plotX + node.dispX;
          node.prevY = node.plotY + node.dispY;
          node.plotX += diffX;
          node.plotY += diffY;
          node.temperature = layout.vectorLength({
            x: diffX,
            y: diffY
          });
        }
        function repulsive(node, force, distanceXY) {
          var factor = force * this.diffTemperature / node.mass / node.degree;
          if (!node.fixedPosition) {
            node.plotX += distanceXY.x * factor;
            node.plotY += distanceXY.y * factor;
          }
        }
        function repulsiveForceFunction(d, k) {
          return (k - d) / d * (k > d ? 1 : 0);
        }
        var VerletIntegration = {
          attractive,
          attractiveForceFunction,
          barycenter,
          getK,
          integrate,
          repulsive,
          repulsiveForceFunction
        };
        return VerletIntegration;
      });
      _registerModule(_modules, "Series/PackedBubble/PackedBubbleIntegration.js", [_modules["Core/Globals.js"], _modules["Series/Networkgraph/VerletIntegration.js"]], function(H, VerletIntegration) {
        var noop = H.noop;
        function barycenter() {
          var layout = this, gravitationalConstant = layout.options.gravitationalConstant, box = layout.box, nodes = layout.nodes;
          var centerX, centerY;
          for (var _i = 0, nodes_1 = nodes; _i < nodes_1.length; _i++) {
            var node = nodes_1[_i];
            if (layout.options.splitSeries && !node.isParentNode) {
              centerX = node.series.parentNode.plotX;
              centerY = node.series.parentNode.plotY;
            } else {
              centerX = box.width / 2;
              centerY = box.height / 2;
            }
            if (!node.fixedPosition) {
              node.plotX -= (node.plotX - centerX) * gravitationalConstant / (node.mass * Math.sqrt(nodes.length));
              node.plotY -= (node.plotY - centerY) * gravitationalConstant / (node.mass * Math.sqrt(nodes.length));
            }
          }
        }
        function repulsive(node, force, distanceXY, repNode) {
          var factor = force * this.diffTemperature / node.mass / node.degree, x = distanceXY.x * factor, y = distanceXY.y * factor;
          if (!node.fixedPosition) {
            node.plotX += x;
            node.plotY += y;
          }
          if (!repNode.fixedPosition) {
            repNode.plotX -= x;
            repNode.plotY -= y;
          }
        }
        function repulsiveForceFunction(d, k, node, repNode) {
          return Math.min(d, (node.marker.radius + repNode.marker.radius) / 2);
        }
        var PackedBubbleIntegration = {
          barycenter,
          getK: noop,
          integrate: VerletIntegration.integrate,
          repulsive,
          repulsiveForceFunction
        };
        return PackedBubbleIntegration;
      });
      _registerModule(_modules, "Series/Networkgraph/EulerIntegration.js", [], function() {
        function attractive(link, force, distanceXY, distanceR) {
          var massFactor = link.getMass(), translatedX = distanceXY.x / distanceR * force, translatedY = distanceXY.y / distanceR * force;
          if (!link.fromNode.fixedPosition) {
            link.fromNode.dispX -= translatedX * massFactor.fromNode / link.fromNode.degree;
            link.fromNode.dispY -= translatedY * massFactor.fromNode / link.fromNode.degree;
          }
          if (!link.toNode.fixedPosition) {
            link.toNode.dispX += translatedX * massFactor.toNode / link.toNode.degree;
            link.toNode.dispY += translatedY * massFactor.toNode / link.toNode.degree;
          }
        }
        function attractiveForceFunction(d, k) {
          return d * d / k;
        }
        function barycenter() {
          var gravitationalConstant = this.options.gravitationalConstant, xFactor = this.barycenter.xFactor, yFactor = this.barycenter.yFactor;
          this.nodes.forEach(function(node) {
            if (!node.fixedPosition) {
              var degree = node.getDegree(), phi = degree * (1 + degree / 2);
              node.dispX += (xFactor - node.plotX) * gravitationalConstant * phi / node.degree;
              node.dispY += (yFactor - node.plotY) * gravitationalConstant * phi / node.degree;
            }
          });
        }
        function getK(layout) {
          return Math.pow(layout.box.width * layout.box.height / layout.nodes.length, 0.3);
        }
        function integrate(layout, node) {
          var distanceR;
          node.dispX += node.dispX * layout.options.friction;
          node.dispY += node.dispY * layout.options.friction;
          distanceR = node.temperature = layout.vectorLength({
            x: node.dispX,
            y: node.dispY
          });
          if (distanceR !== 0) {
            node.plotX += node.dispX / distanceR * Math.min(Math.abs(node.dispX), layout.temperature);
            node.plotY += node.dispY / distanceR * Math.min(Math.abs(node.dispY), layout.temperature);
          }
        }
        function repulsive(node, force, distanceXY, distanceR) {
          node.dispX += distanceXY.x / distanceR * force / node.degree;
          node.dispY += distanceXY.y / distanceR * force / node.degree;
        }
        function repulsiveForceFunction(d, k) {
          return k * k / d;
        }
        var EulerIntegration = {
          attractive,
          attractiveForceFunction,
          barycenter,
          getK,
          integrate,
          repulsive,
          repulsiveForceFunction
        };
        return EulerIntegration;
      });
      _registerModule(_modules, "Series/Networkgraph/QuadTreeNode.js", [], function() {
        var QuadTreeNode = (
          /** @class */
          (function() {
            function QuadTreeNode2(box) {
              this.body = false;
              this.isEmpty = false;
              this.isInternal = false;
              this.nodes = [];
              this.box = box;
              this.boxSize = Math.min(box.width, box.height);
            }
            QuadTreeNode2.prototype.divideBox = function() {
              var halfWidth = this.box.width / 2, halfHeight = this.box.height / 2;
              this.nodes[0] = new QuadTreeNode2({
                left: this.box.left,
                top: this.box.top,
                width: halfWidth,
                height: halfHeight
              });
              this.nodes[1] = new QuadTreeNode2({
                left: this.box.left + halfWidth,
                top: this.box.top,
                width: halfWidth,
                height: halfHeight
              });
              this.nodes[2] = new QuadTreeNode2({
                left: this.box.left + halfWidth,
                top: this.box.top + halfHeight,
                width: halfWidth,
                height: halfHeight
              });
              this.nodes[3] = new QuadTreeNode2({
                left: this.box.left,
                top: this.box.top + halfHeight,
                width: halfWidth,
                height: halfHeight
              });
            };
            QuadTreeNode2.prototype.getBoxPosition = function(point) {
              var left = point.plotX < this.box.left + this.box.width / 2, top = point.plotY < this.box.top + this.box.height / 2;
              var index;
              if (left) {
                if (top) {
                  index = 0;
                } else {
                  index = 3;
                }
              } else {
                if (top) {
                  index = 1;
                } else {
                  index = 2;
                }
              }
              return index;
            };
            QuadTreeNode2.prototype.insert = function(point, depth) {
              var newQuadTreeNode;
              if (this.isInternal) {
                this.nodes[this.getBoxPosition(point)].insert(point, depth - 1);
              } else {
                this.isEmpty = false;
                if (!this.body) {
                  this.isInternal = false;
                  this.body = point;
                } else {
                  if (depth) {
                    this.isInternal = true;
                    this.divideBox();
                    if (this.body !== true) {
                      this.nodes[this.getBoxPosition(this.body)].insert(this.body, depth - 1);
                      this.body = true;
                    }
                    this.nodes[this.getBoxPosition(point)].insert(point, depth - 1);
                  } else {
                    newQuadTreeNode = new QuadTreeNode2({
                      top: point.plotX || NaN,
                      left: point.plotY || NaN,
                      // Width/height below 1px
                      width: 0.1,
                      height: 0.1
                    });
                    newQuadTreeNode.body = point;
                    newQuadTreeNode.isInternal = false;
                    this.nodes.push(newQuadTreeNode);
                  }
                }
              }
            };
            QuadTreeNode2.prototype.updateMassAndCenter = function() {
              var mass = 0, plotX = 0, plotY = 0;
              if (this.isInternal) {
                for (var _i = 0, _a = this.nodes; _i < _a.length; _i++) {
                  var pointMass = _a[_i];
                  if (!pointMass.isEmpty) {
                    mass += pointMass.mass;
                    plotX += pointMass.plotX * pointMass.mass;
                    plotY += pointMass.plotY * pointMass.mass;
                  }
                }
                plotX /= mass;
                plotY /= mass;
              } else if (this.body) {
                mass = this.body.mass;
                plotX = this.body.plotX;
                plotY = this.body.plotY;
              }
              this.mass = mass;
              this.plotX = plotX;
              this.plotY = plotY;
            };
            return QuadTreeNode2;
          })()
        );
        return QuadTreeNode;
      });
      _registerModule(_modules, "Series/Networkgraph/QuadTree.js", [_modules["Series/Networkgraph/QuadTreeNode.js"]], function(QuadTreeNode) {
        var QuadTree = (
          /** @class */
          (function() {
            function QuadTree2(x, y, width, height) {
              this.box = {
                left: x,
                top: y,
                width,
                height
              };
              this.maxDepth = 25;
              this.root = new QuadTreeNode(this.box);
              this.root.isInternal = true;
              this.root.isRoot = true;
              this.root.divideBox();
            }
            QuadTree2.prototype.calculateMassAndCenter = function() {
              this.visitNodeRecursive(null, null, function(node) {
                node.updateMassAndCenter();
              });
            };
            QuadTree2.prototype.insertNodes = function(points) {
              for (var _i = 0, points_1 = points; _i < points_1.length; _i++) {
                var point = points_1[_i];
                this.root.insert(point, this.maxDepth);
              }
            };
            QuadTree2.prototype.visitNodeRecursive = function(node, beforeCallback, afterCallback) {
              var goFurther;
              if (!node) {
                node = this.root;
              }
              if (node === this.root && beforeCallback) {
                goFurther = beforeCallback(node);
              }
              if (goFurther === false) {
                return;
              }
              for (var _i = 0, _a = node.nodes; _i < _a.length; _i++) {
                var qtNode = _a[_i];
                if (qtNode.isInternal) {
                  if (beforeCallback) {
                    goFurther = beforeCallback(qtNode);
                  }
                  if (goFurther === false) {
                    continue;
                  }
                  this.visitNodeRecursive(qtNode, beforeCallback, afterCallback);
                } else if (qtNode.body) {
                  if (beforeCallback) {
                    beforeCallback(qtNode.body);
                  }
                }
                if (afterCallback) {
                  afterCallback(qtNode);
                }
              }
              if (node === this.root && afterCallback) {
                afterCallback(node);
              }
            };
            return QuadTree2;
          })()
        );
        return QuadTree;
      });
      _registerModule(_modules, "Series/Networkgraph/ReingoldFruchtermanLayout.js", [_modules["Series/Networkgraph/EulerIntegration.js"], _modules["Core/Globals.js"], _modules["Series/GraphLayoutComposition.js"], _modules["Series/Networkgraph/QuadTree.js"], _modules["Core/Utilities.js"], _modules["Series/Networkgraph/VerletIntegration.js"]], function(EulerIntegration, H, GraphLayout, QuadTree, U, VerletIntegration) {
        var win = H.win;
        var clamp = U.clamp, defined = U.defined, isFunction = U.isFunction, pick = U.pick;
        var ReingoldFruchtermanLayout = (
          /** @class */
          (function() {
            function ReingoldFruchtermanLayout2() {
              this.attractiveForce = void 0;
              this.box = {};
              this.currentStep = 0;
              this.initialRendering = true;
              this.integration = void 0;
              this.links = [];
              this.nodes = [];
              this.options = void 0;
              this.quadTree = void 0;
              this.repulsiveForce = void 0;
              this.series = [];
              this.simulation = false;
            }
            ReingoldFruchtermanLayout2.compose = function(ChartClass) {
              GraphLayout.compose(ChartClass);
              GraphLayout.integrations.euler = EulerIntegration;
              GraphLayout.integrations.verlet = VerletIntegration;
              GraphLayout.layouts["reingold-fruchterman"] = ReingoldFruchtermanLayout2;
            };
            ReingoldFruchtermanLayout2.prototype.init = function(options) {
              this.options = options;
              this.nodes = [];
              this.links = [];
              this.series = [];
              this.box = {
                x: 0,
                y: 0,
                width: 0,
                height: 0
              };
              this.setInitialRendering(true);
              this.integration = GraphLayout.integrations[options.integration];
              this.enableSimulation = options.enableSimulation;
              this.attractiveForce = pick(options.attractiveForce, this.integration.attractiveForceFunction);
              this.repulsiveForce = pick(options.repulsiveForce, this.integration.repulsiveForceFunction);
              this.approximation = options.approximation;
            };
            ReingoldFruchtermanLayout2.prototype.updateSimulation = function(enable) {
              this.enableSimulation = pick(enable, this.options.enableSimulation);
            };
            ReingoldFruchtermanLayout2.prototype.start = function() {
              var layout = this, series = this.series, options = this.options;
              layout.currentStep = 0;
              layout.forces = series[0] && series[0].forces || [];
              layout.chart = series[0] && series[0].chart;
              if (layout.initialRendering) {
                layout.initPositions();
                series.forEach(function(s) {
                  s.finishedAnimating = true;
                  s.render();
                });
              }
              layout.setK();
              layout.resetSimulation(options);
              if (layout.enableSimulation) {
                layout.step();
              }
            };
            ReingoldFruchtermanLayout2.prototype.step = function() {
              var _this = this;
              var anyLayout = this, allSeries = this.series;
              this.currentStep++;
              if (this.approximation === "barnes-hut") {
                this.createQuadTree();
                this.quadTree.calculateMassAndCenter();
              }
              for (var _i = 0, _a = this.forces || []; _i < _a.length; _i++) {
                var forceName = _a[_i];
                anyLayout[forceName + "Forces"](this.temperature);
              }
              this.applyLimits();
              this.temperature = this.coolDown(this.startTemperature, this.diffTemperature, this.currentStep);
              this.prevSystemTemperature = this.systemTemperature;
              this.systemTemperature = this.getSystemTemperature();
              if (this.enableSimulation) {
                for (var _b = 0, allSeries_1 = allSeries; _b < allSeries_1.length; _b++) {
                  var series = allSeries_1[_b];
                  if (series.chart) {
                    series.render();
                  }
                }
                if (this.maxIterations-- && isFinite(this.temperature) && !this.isStable()) {
                  if (this.simulation) {
                    win.cancelAnimationFrame(this.simulation);
                  }
                  this.simulation = win.requestAnimationFrame(function() {
                    return _this.step();
                  });
                } else {
                  this.simulation = false;
                }
              }
            };
            ReingoldFruchtermanLayout2.prototype.stop = function() {
              if (this.simulation) {
                win.cancelAnimationFrame(this.simulation);
              }
            };
            ReingoldFruchtermanLayout2.prototype.setArea = function(x, y, w, h) {
              this.box = {
                left: x,
                top: y,
                width: w,
                height: h
              };
            };
            ReingoldFruchtermanLayout2.prototype.setK = function() {
              this.k = this.options.linkLength || this.integration.getK(this);
            };
            ReingoldFruchtermanLayout2.prototype.addElementsToCollection = function(elements, collection) {
              for (var _i = 0, elements_1 = elements; _i < elements_1.length; _i++) {
                var element = elements_1[_i];
                if (collection.indexOf(element) === -1) {
                  collection.push(element);
                }
              }
            };
            ReingoldFruchtermanLayout2.prototype.removeElementFromCollection = function(element, collection) {
              var index = collection.indexOf(element);
              if (index !== -1) {
                collection.splice(index, 1);
              }
            };
            ReingoldFruchtermanLayout2.prototype.clear = function() {
              this.nodes.length = 0;
              this.links.length = 0;
              this.series.length = 0;
              this.resetSimulation();
            };
            ReingoldFruchtermanLayout2.prototype.resetSimulation = function() {
              this.forcedStop = false;
              this.systemTemperature = 0;
              this.setMaxIterations();
              this.setTemperature();
              this.setDiffTemperature();
            };
            ReingoldFruchtermanLayout2.prototype.restartSimulation = function() {
              if (!this.simulation) {
                this.setInitialRendering(false);
                if (!this.enableSimulation) {
                  this.setMaxIterations(1);
                } else {
                  this.start();
                }
                if (this.chart) {
                  this.chart.redraw();
                }
                this.setInitialRendering(true);
              } else {
                this.resetSimulation();
              }
            };
            ReingoldFruchtermanLayout2.prototype.setMaxIterations = function(maxIterations) {
              this.maxIterations = pick(maxIterations, this.options.maxIterations);
            };
            ReingoldFruchtermanLayout2.prototype.setTemperature = function() {
              this.temperature = this.startTemperature = Math.sqrt(this.nodes.length);
            };
            ReingoldFruchtermanLayout2.prototype.setDiffTemperature = function() {
              this.diffTemperature = this.startTemperature / (this.options.maxIterations + 1);
            };
            ReingoldFruchtermanLayout2.prototype.setInitialRendering = function(enable) {
              this.initialRendering = enable;
            };
            ReingoldFruchtermanLayout2.prototype.createQuadTree = function() {
              this.quadTree = new QuadTree(this.box.left, this.box.top, this.box.width, this.box.height);
              this.quadTree.insertNodes(this.nodes);
            };
            ReingoldFruchtermanLayout2.prototype.initPositions = function() {
              var initialPositions = this.options.initialPositions;
              if (isFunction(initialPositions)) {
                initialPositions.call(this);
                for (var _i = 0, _a = this.nodes; _i < _a.length; _i++) {
                  var node = _a[_i];
                  if (!defined(node.prevX)) {
                    node.prevX = node.plotX;
                  }
                  if (!defined(node.prevY)) {
                    node.prevY = node.plotY;
                  }
                  node.dispX = 0;
                  node.dispY = 0;
                }
              } else if (initialPositions === "circle") {
                this.setCircularPositions();
              } else {
                this.setRandomPositions();
              }
            };
            ReingoldFruchtermanLayout2.prototype.setCircularPositions = function() {
              var box = this.box, nodes = this.nodes, nodesLength = nodes.length + 1, angle = 2 * Math.PI / nodesLength, rootNodes = nodes.filter(function(node2) {
                return node2.linksTo.length === 0;
              }), visitedNodes = {}, radius = this.options.initialPositionRadius, addToNodes = function(node2) {
                for (var _i2 = 0, _a2 = node2.linksFrom || []; _i2 < _a2.length; _i2++) {
                  var link = _a2[_i2];
                  if (!visitedNodes[link.toNode.id]) {
                    visitedNodes[link.toNode.id] = true;
                    sortedNodes.push(link.toNode);
                    addToNodes(link.toNode);
                  }
                }
              };
              var sortedNodes = [];
              for (var _i = 0, rootNodes_1 = rootNodes; _i < rootNodes_1.length; _i++) {
                var rootNode = rootNodes_1[_i];
                sortedNodes.push(rootNode);
                addToNodes(rootNode);
              }
              if (!sortedNodes.length) {
                sortedNodes = nodes;
              } else {
                for (var _a = 0, nodes_1 = nodes; _a < nodes_1.length; _a++) {
                  var node_1 = nodes_1[_a];
                  if (sortedNodes.indexOf(node_1) === -1) {
                    sortedNodes.push(node_1);
                  }
                }
              }
              var node;
              for (var i = 0, iEnd = sortedNodes.length; i < iEnd; ++i) {
                node = sortedNodes[i];
                node.plotX = node.prevX = pick(node.plotX, box.width / 2 + radius * Math.cos(i * angle));
                node.plotY = node.prevY = pick(node.plotY, box.height / 2 + radius * Math.sin(i * angle));
                node.dispX = 0;
                node.dispY = 0;
              }
            };
            ReingoldFruchtermanLayout2.prototype.setRandomPositions = function() {
              var box = this.box, nodes = this.nodes, nodesLength = nodes.length + 1, unrandom = function(n) {
                var rand = n * n / Math.PI;
                rand = rand - Math.floor(rand);
                return rand;
              };
              var node;
              for (var i = 0, iEnd = nodes.length; i < iEnd; ++i) {
                node = nodes[i];
                node.plotX = node.prevX = pick(node.plotX, box.width * unrandom(i));
                node.plotY = node.prevY = pick(node.plotY, box.height * unrandom(nodesLength + i));
                node.dispX = 0;
                node.dispY = 0;
              }
            };
            ReingoldFruchtermanLayout2.prototype.force = function(name) {
              var args = [];
              for (var _i = 1; _i < arguments.length; _i++) {
                args[_i - 1] = arguments[_i];
              }
              this.integration[name].apply(this, args);
            };
            ReingoldFruchtermanLayout2.prototype.barycenterForces = function() {
              this.getBarycenter();
              this.force("barycenter");
            };
            ReingoldFruchtermanLayout2.prototype.getBarycenter = function() {
              var systemMass = 0, cx = 0, cy = 0;
              for (var _i = 0, _a = this.nodes; _i < _a.length; _i++) {
                var node = _a[_i];
                cx += node.plotX * node.mass;
                cy += node.plotY * node.mass;
                systemMass += node.mass;
              }
              this.barycenter = {
                x: cx,
                y: cy,
                xFactor: cx / systemMass,
                yFactor: cy / systemMass
              };
              return this.barycenter;
            };
            ReingoldFruchtermanLayout2.prototype.barnesHutApproximation = function(node, quadNode) {
              var distanceXY = this.getDistXY(
                node,
                quadNode
              ), distanceR = this.vectorLength(distanceXY);
              var goDeeper, force;
              if (node !== quadNode && distanceR !== 0) {
                if (quadNode.isInternal) {
                  if (quadNode.boxSize / distanceR < this.options.theta && distanceR !== 0) {
                    force = this.repulsiveForce(distanceR, this.k);
                    this.force("repulsive", node, force * quadNode.mass, distanceXY, distanceR);
                    goDeeper = false;
                  } else {
                    goDeeper = true;
                  }
                } else {
                  force = this.repulsiveForce(distanceR, this.k);
                  this.force("repulsive", node, force * quadNode.mass, distanceXY, distanceR);
                }
              }
              return goDeeper;
            };
            ReingoldFruchtermanLayout2.prototype.repulsiveForces = function() {
              var _this = this;
              if (this.approximation === "barnes-hut") {
                var _loop_1 = function(node2) {
                  this_1.quadTree.visitNodeRecursive(
                    null,
                    function(quadNode) {
                      return _this.barnesHutApproximation(
                        node2,
                        quadNode
                      );
                    }
                  );
                };
                var this_1 = this;
                for (var _i = 0, _a = this.nodes; _i < _a.length; _i++) {
                  var node = _a[_i];
                  _loop_1(node);
                }
              } else {
                var force = void 0, distanceR = void 0, distanceXY = void 0;
                for (var _b = 0, _c = this.nodes; _b < _c.length; _b++) {
                  var node = _c[_b];
                  for (var _d = 0, _e = this.nodes; _d < _e.length; _d++) {
                    var repNode = _e[_d];
                    if (
                      // Node cannot repulse itself:
                      node !== repNode && // Only close nodes affect each other:
                      // layout.getDistR(node, repNode) < 2 * k &&
                      // Not dragged:
                      !node.fixedPosition
                    ) {
                      distanceXY = this.getDistXY(node, repNode);
                      distanceR = this.vectorLength(distanceXY);
                      if (distanceR !== 0) {
                        force = this.repulsiveForce(distanceR, this.k);
                        this.force("repulsive", node, force * repNode.mass, distanceXY, distanceR);
                      }
                    }
                  }
                }
              }
            };
            ReingoldFruchtermanLayout2.prototype.attractiveForces = function() {
              var distanceXY, distanceR, force;
              for (var _i = 0, _a = this.links; _i < _a.length; _i++) {
                var link = _a[_i];
                if (link.fromNode && link.toNode) {
                  distanceXY = this.getDistXY(link.fromNode, link.toNode);
                  distanceR = this.vectorLength(distanceXY);
                  if (distanceR !== 0) {
                    force = this.attractiveForce(distanceR, this.k);
                    this.force("attractive", link, force, distanceXY, distanceR);
                  }
                }
              }
            };
            ReingoldFruchtermanLayout2.prototype.applyLimits = function() {
              var nodes = this.nodes;
              for (var _i = 0, nodes_2 = nodes; _i < nodes_2.length; _i++) {
                var node = nodes_2[_i];
                if (node.fixedPosition) {
                  return;
                }
                this.integration.integrate(this, node);
                this.applyLimitBox(node, this.box);
                node.dispX = 0;
                node.dispY = 0;
              }
            };
            ReingoldFruchtermanLayout2.prototype.applyLimitBox = function(node, box) {
              var radius = node.radius;
              node.plotX = clamp(node.plotX, box.left + radius, box.width - radius);
              node.plotY = clamp(node.plotY, box.top + radius, box.height - radius);
            };
            ReingoldFruchtermanLayout2.prototype.coolDown = function(temperature, temperatureStep, currentStep) {
              return temperature - temperatureStep * currentStep;
            };
            ReingoldFruchtermanLayout2.prototype.isStable = function() {
              return Math.abs(this.systemTemperature - this.prevSystemTemperature) < 1e-5 || this.temperature <= 0;
            };
            ReingoldFruchtermanLayout2.prototype.getSystemTemperature = function() {
              var value = 0;
              for (var _i = 0, _a = this.nodes; _i < _a.length; _i++) {
                var node = _a[_i];
                value += node.temperature;
              }
              return value;
            };
            ReingoldFruchtermanLayout2.prototype.vectorLength = function(vector) {
              return Math.sqrt(vector.x * vector.x + vector.y * vector.y);
            };
            ReingoldFruchtermanLayout2.prototype.getDistR = function(nodeA, nodeB) {
              var distance = this.getDistXY(
                nodeA,
                nodeB
              );
              return this.vectorLength(distance);
            };
            ReingoldFruchtermanLayout2.prototype.getDistXY = function(nodeA, nodeB) {
              var xDist = nodeA.plotX - nodeB.plotX, yDist = nodeA.plotY - nodeB.plotY;
              return {
                x: xDist,
                y: yDist,
                absX: Math.abs(xDist),
                absY: Math.abs(yDist)
              };
            };
            return ReingoldFruchtermanLayout2;
          })()
        );
        return ReingoldFruchtermanLayout;
      });
      _registerModule(_modules, "Series/PackedBubble/PackedBubbleLayout.js", [_modules["Series/GraphLayoutComposition.js"], _modules["Series/PackedBubble/PackedBubbleIntegration.js"], _modules["Series/Networkgraph/ReingoldFruchtermanLayout.js"], _modules["Core/Utilities.js"]], function(GraphLayout, PackedBubbleIntegration, ReingoldFruchtermanLayout, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var addEvent = U.addEvent, pick = U.pick;
        var composedClasses = [];
        function chartGetSelectedParentNodes() {
          var allSeries = this.series, selectedParentsNodes = [];
          allSeries.forEach(function(series) {
            if (series.parentNode && series.parentNode.selected) {
              selectedParentsNodes.push(series.parentNode);
            }
          });
          return selectedParentsNodes;
        }
        function onChartBeforeRedraw() {
          if (this.allDataPoints) {
            delete this.allDataPoints;
          }
        }
        var PackedBubbleLayout = (
          /** @class */
          (function(_super) {
            __extends(PackedBubbleLayout2, _super);
            function PackedBubbleLayout2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.index = NaN;
              _this.nodes = [];
              _this.options = void 0;
              _this.series = [];
              return _this;
            }
            PackedBubbleLayout2.compose = function(ChartClass) {
              ReingoldFruchtermanLayout.compose(ChartClass);
              GraphLayout.integrations.packedbubble = PackedBubbleIntegration;
              GraphLayout.layouts.packedbubble = PackedBubbleLayout2;
              if (composedClasses.indexOf(ChartClass) === -1) {
                composedClasses.push(ChartClass);
                addEvent(ChartClass, "beforeRedraw", onChartBeforeRedraw);
                var chartProto = ChartClass.prototype;
                chartProto.getSelectedParentNodes = chartGetSelectedParentNodes;
              }
            };
            PackedBubbleLayout2.prototype.beforeStep = function() {
              if (this.options.marker) {
                this.series.forEach(function(series) {
                  if (series) {
                    series.calculateParentRadius();
                  }
                });
              }
            };
            PackedBubbleLayout2.prototype.isStable = function() {
              var tempDiff = Math.abs(this.prevSystemTemperature - this.systemTemperature);
              var upScaledTemperature = 10 * this.systemTemperature / Math.sqrt(this.nodes.length);
              return Math.abs(upScaledTemperature) < 1 && tempDiff < 1e-5 || this.temperature <= 0;
            };
            PackedBubbleLayout2.prototype.setCircularPositions = function() {
              var layout = this, box = layout.box, nodes = layout.nodes, nodesLength = nodes.length + 1, angle = 2 * Math.PI / nodesLength, radius = layout.options.initialPositionRadius;
              var centerX, centerY, index = 0;
              for (var _i = 0, nodes_1 = nodes; _i < nodes_1.length; _i++) {
                var node = nodes_1[_i];
                if (layout.options.splitSeries && !node.isParentNode) {
                  centerX = node.series.parentNode.plotX;
                  centerY = node.series.parentNode.plotY;
                } else {
                  centerX = box.width / 2;
                  centerY = box.height / 2;
                }
                node.plotX = node.prevX = pick(node.plotX, centerX + radius * Math.cos(node.index || index * angle));
                node.plotY = node.prevY = pick(node.plotY, centerY + radius * Math.sin(node.index || index * angle));
                node.dispX = 0;
                node.dispY = 0;
                index++;
              }
            };
            PackedBubbleLayout2.prototype.repulsiveForces = function() {
              var layout = this, bubblePadding = layout.options.bubblePadding;
              var force, distanceR, distanceXY;
              layout.nodes.forEach(function(node) {
                node.degree = node.mass;
                node.neighbours = 0;
                layout.nodes.forEach(function(repNode) {
                  force = 0;
                  if (
                    // Node cannot repulse itself:
                    node !== repNode && // Only close nodes affect each other:
                    // Not dragged:
                    !node.fixedPosition && (layout.options.seriesInteraction || node.series === repNode.series)
                  ) {
                    distanceXY = layout.getDistXY(node, repNode);
                    distanceR = layout.vectorLength(distanceXY) - (node.marker.radius + repNode.marker.radius + bubblePadding);
                    if (distanceR < 0) {
                      node.degree += 0.01;
                      node.neighbours++;
                      force = layout.repulsiveForce(-distanceR / Math.sqrt(node.neighbours), layout.k, node, repNode);
                    }
                    layout.force("repulsive", node, force * repNode.mass, distanceXY, repNode, distanceR);
                  }
                });
              });
            };
            PackedBubbleLayout2.prototype.applyLimitBox = function(node, box) {
              var layout = this, factor = 0.01;
              var distanceXY, distanceR;
              if (layout.options.splitSeries && !node.isParentNode && layout.options.parentNodeLimit) {
                distanceXY = layout.getDistXY(node, node.series.parentNode);
                distanceR = node.series.parentNodeRadius - node.marker.radius - layout.vectorLength(distanceXY);
                if (distanceR < 0 && distanceR > -2 * node.marker.radius) {
                  node.plotX -= distanceXY.x * factor;
                  node.plotY -= distanceXY.y * factor;
                }
              }
              _super.prototype.applyLimitBox.call(this, node, box);
            };
            return PackedBubbleLayout2;
          })(ReingoldFruchtermanLayout)
        );
        GraphLayout.layouts.packedbubble = PackedBubbleLayout;
        return PackedBubbleLayout;
      });
      _registerModule(_modules, "Series/PackedBubble/PackedBubbleSeries.js", [_modules["Core/Color/Color.js"], _modules["Series/DragNodesComposition.js"], _modules["Series/GraphLayoutComposition.js"], _modules["Core/Globals.js"], _modules["Series/PackedBubble/PackedBubblePoint.js"], _modules["Series/PackedBubble/PackedBubbleSeriesDefaults.js"], _modules["Series/PackedBubble/PackedBubbleLayout.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(Color, DragNodesComposition, GraphLayout, H, PackedBubblePoint, PackedBubbleSeriesDefaults, PackedBubbleLayout, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var color = Color.parse;
        var noop = H.noop;
        var seriesProto = SeriesRegistry.series.prototype, BubbleSeries = SeriesRegistry.seriesTypes.bubble;
        var addEvent = U.addEvent, clamp = U.clamp, defined = U.defined, extend = U.extend, fireEvent = U.fireEvent, isArray = U.isArray, isNumber = U.isNumber, merge = U.merge, pick = U.pick;
        var PackedBubbleSeries = (
          /** @class */
          (function(_super) {
            __extends(PackedBubbleSeries2, _super);
            function PackedBubbleSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.chart = void 0;
              _this.data = void 0;
              _this.layout = void 0;
              _this.options = void 0;
              _this.parentNodeMass = 0;
              _this.points = void 0;
              _this.xData = void 0;
              return _this;
            }
            PackedBubbleSeries2.compose = function(AxisClass, ChartClass, LegendClass, SeriesClass) {
              BubbleSeries.compose(AxisClass, ChartClass, LegendClass, SeriesClass);
              DragNodesComposition.compose(ChartClass);
              PackedBubbleLayout.compose(ChartClass);
            };
            PackedBubbleSeries2.prototype.accumulateAllPoints = function() {
              var chart = this.chart, allDataPoints = [];
              var yData;
              for (var _i = 0, _a = chart.series; _i < _a.length; _i++) {
                var series = _a[_i];
                if (series.is("packedbubble") && // #13574
                series.visible || !chart.options.chart.ignoreHiddenSeries) {
                  yData = series.yData || [];
                  for (var j = 0; j < yData.length; j++) {
                    allDataPoints.push([
                      null,
                      null,
                      yData[j],
                      series.index,
                      j,
                      {
                        id: j,
                        marker: {
                          radius: 0
                        }
                      }
                    ]);
                  }
                }
              }
              return allDataPoints;
            };
            PackedBubbleSeries2.prototype.addLayout = function() {
              var layoutOptions = this.options.layoutAlgorithm = this.options.layoutAlgorithm || {}, layoutType = layoutOptions.type || "packedbubble", chartOptions = this.chart.options.chart;
              var graphLayoutsStorage = this.chart.graphLayoutsStorage, graphLayoutsLookup = this.chart.graphLayoutsLookup, layout;
              if (!graphLayoutsStorage) {
                this.chart.graphLayoutsStorage = graphLayoutsStorage = {};
                this.chart.graphLayoutsLookup = graphLayoutsLookup = [];
              }
              layout = graphLayoutsStorage[layoutType];
              if (!layout) {
                layoutOptions.enableSimulation = !defined(chartOptions.forExport) ? layoutOptions.enableSimulation : !chartOptions.forExport;
                graphLayoutsStorage[layoutType] = layout = new GraphLayout.layouts[layoutType]();
                layout.init(layoutOptions);
                graphLayoutsLookup.splice(layout.index, 0, layout);
              }
              this.layout = layout;
              this.points.forEach(function(node) {
                node.mass = 2;
                node.degree = 1;
                node.collisionNmb = 1;
              });
              layout.setArea(0, 0, this.chart.plotWidth, this.chart.plotHeight);
              layout.addElementsToCollection([this], layout.series);
              layout.addElementsToCollection(this.points, layout.nodes);
            };
            PackedBubbleSeries2.prototype.addSeriesLayout = function() {
              var layoutOptions = this.options.layoutAlgorithm = this.options.layoutAlgorithm || {}, layoutType = layoutOptions.type || "packedbubble", graphLayoutsStorage = this.chart.graphLayoutsStorage, graphLayoutsLookup = this.chart.graphLayoutsLookup, parentNodeOptions = merge(
                layoutOptions,
                layoutOptions.parentNodeOptions,
                {
                  enableSimulation: this.layout.options.enableSimulation
                }
              );
              var seriesLayout = graphLayoutsStorage[layoutType + "-series"];
              if (!seriesLayout) {
                graphLayoutsStorage[layoutType + "-series"] = seriesLayout = new GraphLayout.layouts[layoutType]();
                seriesLayout.init(parentNodeOptions);
                graphLayoutsLookup.splice(seriesLayout.index, 0, seriesLayout);
              }
              this.parentNodeLayout = seriesLayout;
              this.createParentNodes();
            };
            PackedBubbleSeries2.prototype.calculateParentRadius = function() {
              var bBox = this.seriesBox(), parentPadding = 20, minParentRadius = 20;
              this.parentNodeRadius = clamp(Math.sqrt(2 * this.parentNodeMass / Math.PI) + parentPadding, minParentRadius, bBox ? Math.max(Math.sqrt(Math.pow(bBox.width, 2) + Math.pow(bBox.height, 2)) / 2 + parentPadding, minParentRadius) : Math.sqrt(2 * this.parentNodeMass / Math.PI) + parentPadding);
              if (this.parentNode) {
                this.parentNode.marker.radius = this.parentNode.radius = this.parentNodeRadius;
              }
            };
            PackedBubbleSeries2.prototype.calculateZExtremes = function() {
              var chart = this.chart, allSeries = chart.series;
              var zMin = this.options.zMin, zMax = this.options.zMax, valMin = Infinity, valMax = -Infinity;
              if (zMin && zMax) {
                return [zMin, zMax];
              }
              allSeries.forEach(function(series) {
                series.yData.forEach(function(y) {
                  if (defined(y)) {
                    if (y > valMax) {
                      valMax = y;
                    }
                    if (y < valMin) {
                      valMin = y;
                    }
                  }
                });
              });
              zMin = pick(zMin, valMin);
              zMax = pick(zMax, valMax);
              return [zMin, zMax];
            };
            PackedBubbleSeries2.prototype.checkOverlap = function(bubble1, bubble2) {
              var diffX = bubble1[0] - bubble2[0], diffY = bubble1[1] - bubble2[1], sumRad = bubble1[2] + bubble2[2];
              return Math.sqrt(diffX * diffX + diffY * diffY) - Math.abs(sumRad) < -1e-3;
            };
            PackedBubbleSeries2.prototype.createParentNodes = function() {
              var _this = this;
              var PackedBubblePoint2 = this.pointClass, chart = this.chart, parentNodeLayout = this.parentNodeLayout, layoutOptions = this.layout.options;
              var nodeAdded, parentNode = this.parentNode, parentMarkerOptions = {
                radius: this.parentNodeRadius,
                lineColor: this.color,
                fillColor: color(this.color).brighten(0.4).get()
              };
              if (layoutOptions.parentNodeOptions) {
                parentMarkerOptions = merge(layoutOptions.parentNodeOptions.marker || {}, parentMarkerOptions);
              }
              this.parentNodeMass = 0;
              this.points.forEach(function(p) {
                _this.parentNodeMass += Math.PI * Math.pow(p.marker.radius, 2);
              });
              this.calculateParentRadius();
              parentNodeLayout.nodes.forEach(function(node) {
                if (node.seriesIndex === _this.index) {
                  nodeAdded = true;
                }
              });
              parentNodeLayout.setArea(0, 0, chart.plotWidth, chart.plotHeight);
              if (!nodeAdded) {
                if (!parentNode) {
                  parentNode = new PackedBubblePoint2().init(this, {
                    mass: this.parentNodeRadius / 2,
                    marker: parentMarkerOptions,
                    dataLabels: {
                      inside: false
                    },
                    states: {
                      normal: {
                        marker: parentMarkerOptions
                      },
                      hover: {
                        marker: parentMarkerOptions
                      }
                    },
                    dataLabelOnNull: true,
                    degree: this.parentNodeRadius,
                    isParentNode: true,
                    seriesIndex: this.index
                  });
                }
                if (this.parentNode) {
                  parentNode.plotX = this.parentNode.plotX;
                  parentNode.plotY = this.parentNode.plotY;
                }
                this.parentNode = parentNode;
                parentNodeLayout.addElementsToCollection([this], parentNodeLayout.series);
                parentNodeLayout.addElementsToCollection([parentNode], parentNodeLayout.nodes);
              }
            };
            PackedBubbleSeries2.prototype.deferLayout = function() {
              var layoutOptions = this.options.layoutAlgorithm;
              if (!this.visible) {
                return;
              }
              this.addLayout();
              if (layoutOptions.splitSeries) {
                this.addSeriesLayout();
              }
            };
            PackedBubbleSeries2.prototype.destroy = function() {
              var _this = this;
              if (this.chart.graphLayoutsLookup) {
                this.chart.graphLayoutsLookup.forEach(function(layout) {
                  layout.removeElementFromCollection(_this, layout.series);
                }, this);
              }
              if (this.parentNode && this.parentNodeLayout) {
                this.parentNodeLayout.removeElementFromCollection(this.parentNode, this.parentNodeLayout.nodes);
                if (this.parentNode.dataLabel) {
                  this.parentNode.dataLabel = this.parentNode.dataLabel.destroy();
                }
              }
              seriesProto.destroy.apply(this, arguments);
            };
            PackedBubbleSeries2.prototype.drawDataLabels = function() {
              seriesProto.drawDataLabels.call(this, this.points);
              if (this.parentNode) {
                this.parentNode.formatPrefix = "parentNode";
                seriesProto.drawDataLabels.call(this, [this.parentNode]);
              }
            };
            PackedBubbleSeries2.prototype.drawGraph = function() {
              if (!this.layout || !this.layout.options.splitSeries) {
                return;
              }
              var chart = this.chart, nodeMarker = this.layout.options.parentNodeOptions.marker, parentOptions = {
                fill: nodeMarker.fillColor || color(this.color).brighten(0.4).get(),
                opacity: nodeMarker.fillOpacity,
                stroke: nodeMarker.lineColor || this.color,
                "stroke-width": pick(
                  nodeMarker.lineWidth,
                  this.options.lineWidth
                )
              };
              var parentAttribs = {};
              if (!this.parentNodesGroup) {
                this.parentNodesGroup = this.plotGroup("parentNodesGroup", "parentNode", this.visible ? "inherit" : "hidden", 0.1, chart.seriesGroup);
                this.group.attr({
                  zIndex: 2
                });
              }
              this.calculateParentRadius();
              parentAttribs = merge({
                x: this.parentNode.plotX - this.parentNodeRadius,
                y: this.parentNode.plotY - this.parentNodeRadius,
                width: this.parentNodeRadius * 2,
                height: this.parentNodeRadius * 2
              }, parentOptions);
              if (!this.parentNode.graphic) {
                this.graph = this.parentNode.graphic = chart.renderer.symbol(parentOptions.symbol).add(this.parentNodesGroup);
              }
              this.parentNode.graphic.attr(parentAttribs);
            };
            PackedBubbleSeries2.prototype.drawTracker = function() {
              var parentNode = this.parentNode;
              var dataLabels;
              _super.prototype.drawTracker.call(this);
              if (parentNode) {
                dataLabels = isArray(parentNode.dataLabels) ? parentNode.dataLabels : parentNode.dataLabel ? [parentNode.dataLabel] : [];
                if (parentNode.graphic) {
                  parentNode.graphic.element.point = parentNode;
                }
                dataLabels.forEach(function(dataLabel) {
                  if (dataLabel.div) {
                    dataLabel.div.point = parentNode;
                  } else {
                    dataLabel.element.point = parentNode;
                  }
                });
              }
            };
            PackedBubbleSeries2.prototype.getPointRadius = function() {
              var _this = this;
              var chart = this.chart, plotWidth = chart.plotWidth, plotHeight = chart.plotHeight, seriesOptions = this.options, useSimulation = seriesOptions.useSimulation, smallestSize = Math.min(
                plotWidth,
                plotHeight
              ), extremes = {}, radii = [], allDataPoints = chart.allDataPoints || [], allDataPointsLength = allDataPoints.length;
              var minSize, maxSize, value, radius;
              ["minSize", "maxSize"].forEach(function(prop) {
                var length = parseInt(seriesOptions[prop], 10), isPercent = /%$/.test(seriesOptions[prop]);
                extremes[prop] = isPercent ? smallestSize * length / 100 : length * Math.sqrt(allDataPointsLength);
              });
              chart.minRadius = minSize = extremes.minSize / Math.sqrt(allDataPointsLength);
              chart.maxRadius = maxSize = extremes.maxSize / Math.sqrt(allDataPointsLength);
              var zExtremes = useSimulation ? this.calculateZExtremes() : [
                minSize,
                maxSize
              ];
              allDataPoints.forEach(function(point, i) {
                value = useSimulation ? clamp(point[2], zExtremes[0], zExtremes[1]) : point[2];
                radius = _this.getRadius(zExtremes[0], zExtremes[1], minSize, maxSize, value);
                if (radius === 0) {
                  radius = null;
                }
                allDataPoints[i][2] = radius;
                radii.push(radius);
              });
              this.radii = radii;
            };
            PackedBubbleSeries2.prototype.init = function() {
              seriesProto.init.apply(this, arguments);
              this.eventsToUnbind.push(addEvent(this, "updatedData", function() {
                var _this = this;
                this.chart.series.forEach(function(s) {
                  if (s.type === _this.type) {
                    s.isDirty = true;
                  }
                }, this);
              }));
              return this;
            };
            PackedBubbleSeries2.prototype.onMouseUp = function(dnPoint) {
              var point = dnPoint;
              if (point.fixedPosition && !point.removed) {
                var layout_1 = this.layout, parentNodeLayout = this.parentNodeLayout;
                var distanceXY_1, distanceR_1;
                if (parentNodeLayout && layout_1.options.dragBetweenSeries) {
                  parentNodeLayout.nodes.forEach(function(node) {
                    if (point && point.marker && node !== point.series.parentNode) {
                      distanceXY_1 = layout_1.getDistXY(point, node);
                      distanceR_1 = layout_1.vectorLength(distanceXY_1) - node.marker.radius - point.marker.radius;
                      if (distanceR_1 < 0) {
                        node.series.addPoint(merge(point.options, {
                          plotX: point.plotX,
                          plotY: point.plotY
                        }), false);
                        layout_1.removeElementFromCollection(point, layout_1.nodes);
                        point.remove();
                      }
                    }
                  });
                }
                DragNodesComposition.onMouseUp.apply(this, arguments);
              }
            };
            PackedBubbleSeries2.prototype.placeBubbles = function(allDataPoints) {
              var checkOverlap = this.checkOverlap, positionBubble = this.positionBubble, bubblePos = [];
              var stage = 1, j = 0, k = 0, calculatedBubble, arr = [], i;
              var sortedArr = allDataPoints.sort(function(a, b) {
                return b[2] - a[2];
              });
              if (sortedArr.length) {
                bubblePos.push([
                  [
                    0,
                    0,
                    sortedArr[0][2],
                    sortedArr[0][3],
                    sortedArr[0][4]
                  ]
                  // point index
                ]);
                if (sortedArr.length > 1) {
                  bubblePos.push([
                    [
                      0,
                      0 - sortedArr[1][2] - sortedArr[0][2],
                      // move bubble above first one
                      sortedArr[1][2],
                      sortedArr[1][3],
                      sortedArr[1][4]
                    ]
                  ]);
                  for (i = 2; i < sortedArr.length; i++) {
                    sortedArr[i][2] = sortedArr[i][2] || 1;
                    calculatedBubble = positionBubble(bubblePos[stage][j], bubblePos[stage - 1][k], sortedArr[i]);
                    if (checkOverlap(calculatedBubble, bubblePos[stage][0])) {
                      bubblePos.push([]);
                      k = 0;
                      bubblePos[stage + 1].push(positionBubble(bubblePos[stage][j], bubblePos[stage][0], sortedArr[i]));
                      stage++;
                      j = 0;
                    } else if (stage > 1 && bubblePos[stage - 1][k + 1] && checkOverlap(calculatedBubble, bubblePos[stage - 1][k + 1])) {
                      k++;
                      bubblePos[stage].push(positionBubble(bubblePos[stage][j], bubblePos[stage - 1][k], sortedArr[i]));
                      j++;
                    } else {
                      j++;
                      bubblePos[stage].push(calculatedBubble);
                    }
                  }
                }
                this.chart.stages = bubblePos;
                this.chart.rawPositions = [].concat.apply([], bubblePos);
                this.resizeRadius();
                arr = this.chart.rawPositions;
              }
              return arr;
            };
            PackedBubbleSeries2.prototype.pointAttribs = function(point, state) {
              var options = this.options, hasParentMarker = point && point.isParentNode;
              var markerOptions = options.marker;
              if (hasParentMarker && options.layoutAlgorithm && options.layoutAlgorithm.parentNodeOptions) {
                markerOptions = options.layoutAlgorithm.parentNodeOptions.marker;
              }
              var fillOpacity = markerOptions.fillOpacity, attr = seriesProto.pointAttribs.call(
                this,
                point,
                state
              );
              if (fillOpacity !== 1) {
                attr["fill-opacity"] = fillOpacity;
              }
              return attr;
            };
            PackedBubbleSeries2.prototype.positionBubble = function(lastBubble, newOrigin, nextBubble) {
              var sqrt = Math.sqrt, asin = Math.asin, acos = Math.acos, pow = Math.pow, abs = Math.abs, distance = sqrt(
                // dist between lastBubble and newOrigin
                pow(lastBubble[0] - newOrigin[0], 2) + pow(lastBubble[1] - newOrigin[1], 2)
              ), alfa = acos(
                // from cosinus theorem: alfa is an angle used for
                // calculating correct position
                (pow(distance, 2) + pow(nextBubble[2] + newOrigin[2], 2) - pow(nextBubble[2] + lastBubble[2], 2)) / (2 * (nextBubble[2] + newOrigin[2]) * distance)
              ), beta = asin(
                // from sinus theorem.
                abs(lastBubble[0] - newOrigin[0]) / distance
              ), gamma = lastBubble[1] - newOrigin[1] < 0 ? 0 : Math.PI, delta = (lastBubble[0] - newOrigin[0]) * (lastBubble[1] - newOrigin[1]) < 0 ? 1 : -1, finalAngle = gamma + alfa + beta * delta, cosA = Math.cos(finalAngle), sinA = Math.sin(finalAngle), posX = newOrigin[0] + (newOrigin[2] + nextBubble[2]) * sinA, posY = newOrigin[1] - (newOrigin[2] + nextBubble[2]) * cosA;
              return [
                posX,
                posY,
                nextBubble[2],
                nextBubble[3],
                nextBubble[4]
              ];
            };
            PackedBubbleSeries2.prototype.render = function() {
              var dataLabels = [];
              seriesProto.render.apply(this, arguments);
              if (!this.options.dataLabels.allowOverlap) {
                this.data.forEach(function(point) {
                  if (isArray(point.dataLabels)) {
                    point.dataLabels.forEach(function(dataLabel) {
                      dataLabels.push(dataLabel);
                    });
                  }
                });
                if (this.options.useSimulation) {
                  this.chart.hideOverlappingLabels(dataLabels);
                }
              }
            };
            PackedBubbleSeries2.prototype.resizeRadius = function() {
              var chart = this.chart, positions = chart.rawPositions, min = Math.min, max = Math.max, plotLeft = chart.plotLeft, plotTop = chart.plotTop, chartHeight = chart.plotHeight, chartWidth = chart.plotWidth;
              var minX, maxX, minY, maxY, radius;
              minX = minY = Number.POSITIVE_INFINITY;
              maxX = maxY = Number.NEGATIVE_INFINITY;
              for (var _i = 0, positions_1 = positions; _i < positions_1.length; _i++) {
                var position = positions_1[_i];
                radius = position[2];
                minX = min(minX, position[0] - radius);
                maxX = max(maxX, position[0] + radius);
                minY = min(minY, position[1] - radius);
                maxY = max(maxY, position[1] + radius);
              }
              var bBox = [
                maxX - minX,
                maxY - minY
              ], spaceRatio = [
                (chartWidth - plotLeft) / bBox[0],
                (chartHeight - plotTop) / bBox[1]
              ], smallerDimension = min.apply(
                [],
                spaceRatio
              );
              if (Math.abs(smallerDimension - 1) > 1e-10) {
                for (var _a = 0, positions_2 = positions; _a < positions_2.length; _a++) {
                  var position = positions_2[_a];
                  position[2] *= smallerDimension;
                }
                this.placeBubbles(positions);
              } else {
                chart.diffY = chartHeight / 2 + plotTop - minY - (maxY - minY) / 2;
                chart.diffX = chartWidth / 2 + plotLeft - minX - (maxX - minX) / 2;
              }
            };
            PackedBubbleSeries2.prototype.seriesBox = function() {
              var chart = this.chart, data = this.data, max = Math.max, min = Math.min, bBox = [
                chart.plotLeft,
                chart.plotLeft + chart.plotWidth,
                chart.plotTop,
                chart.plotTop + chart.plotHeight
              ];
              var radius;
              data.forEach(function(p) {
                if (defined(p.plotX) && defined(p.plotY) && p.marker.radius) {
                  radius = p.marker.radius;
                  bBox[0] = min(bBox[0], p.plotX - radius);
                  bBox[1] = max(bBox[1], p.plotX + radius);
                  bBox[2] = min(bBox[2], p.plotY - radius);
                  bBox[3] = max(bBox[3], p.plotY + radius);
                }
              });
              return isNumber(bBox.width / bBox.height) ? bBox : null;
            };
            PackedBubbleSeries2.prototype.setVisible = function() {
              var series = this;
              seriesProto.setVisible.apply(series, arguments);
              if (series.parentNodeLayout && series.graph) {
                if (series.visible) {
                  series.graph.show();
                  if (series.parentNode.dataLabel) {
                    series.parentNode.dataLabel.show();
                  }
                } else {
                  series.graph.hide();
                  series.parentNodeLayout.removeElementFromCollection(series.parentNode, series.parentNodeLayout.nodes);
                  if (series.parentNode.dataLabel) {
                    series.parentNode.dataLabel.hide();
                  }
                }
              } else if (series.layout) {
                if (series.visible) {
                  series.layout.addElementsToCollection(series.points, series.layout.nodes);
                } else {
                  series.points.forEach(function(node) {
                    series.layout.removeElementFromCollection(node, series.layout.nodes);
                  });
                }
              }
            };
            PackedBubbleSeries2.prototype.translate = function() {
              var chart = this.chart, data = this.data, index = this.index, useSimulation = this.options.useSimulation;
              var point, radius, positions;
              this.processedXData = this.xData;
              this.generatePoints();
              if (!defined(chart.allDataPoints)) {
                chart.allDataPoints = this.accumulateAllPoints();
                this.getPointRadius();
              }
              if (useSimulation) {
                positions = chart.allDataPoints;
              } else {
                positions = this.placeBubbles(chart.allDataPoints);
                this.options.draggable = false;
              }
              for (var _i = 0, positions_3 = positions; _i < positions_3.length; _i++) {
                var position = positions_3[_i];
                if (position[3] === index) {
                  point = data[position[4]];
                  radius = pick(position[2], void 0);
                  if (!useSimulation) {
                    point.plotX = position[0] - chart.plotLeft + chart.diffX;
                    point.plotY = position[1] - chart.plotTop + chart.diffY;
                  }
                  if (isNumber(radius)) {
                    point.marker = extend(point.marker, {
                      radius,
                      width: 2 * radius,
                      height: 2 * radius
                    });
                    point.radius = radius;
                  }
                }
              }
              if (useSimulation) {
                this.deferLayout();
              }
              fireEvent(this, "afterTranslate");
            };
            PackedBubbleSeries2.defaultOptions = merge(BubbleSeries.defaultOptions, PackedBubbleSeriesDefaults);
            return PackedBubbleSeries2;
          })(BubbleSeries)
        );
        extend(PackedBubbleSeries.prototype, {
          pointClass: PackedBubblePoint,
          axisTypes: [],
          directTouch: true,
          forces: ["barycenter", "repulsive"],
          hasDraggableNodes: true,
          isCartesian: false,
          noSharedTooltip: true,
          pointArrayMap: ["value"],
          pointValKey: "value",
          requireSorting: false,
          trackerGroups: ["group", "dataLabelsGroup", "parentNodesGroup"],
          alignDataLabel: seriesProto.alignDataLabel,
          indexateNodes: noop,
          onMouseDown: DragNodesComposition.onMouseDown,
          onMouseMove: DragNodesComposition.onMouseMove,
          redrawHalo: DragNodesComposition.redrawHalo,
          searchPoint: noop
          // solving #12287
        });
        SeriesRegistry.registerSeriesType("packedbubble", PackedBubbleSeries);
        "";
        return PackedBubbleSeries;
      });
      _registerModule(_modules, "Series/Polygon/PolygonSeries.js", [_modules["Core/Globals.js"], _modules["Core/Legend/LegendSymbol.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(H, LegendSymbol, SeriesRegistry, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var noop = H.noop;
        var Series = SeriesRegistry.series, _a = SeriesRegistry.seriesTypes, AreaSeries = _a.area, LineSeries = _a.line, ScatterSeries = _a.scatter;
        var extend = U.extend, merge = U.merge;
        var PolygonSeries = (
          /** @class */
          (function(_super) {
            __extends(PolygonSeries2, _super);
            function PolygonSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.options = void 0;
              _this.points = void 0;
              return _this;
            }
            PolygonSeries2.prototype.getGraphPath = function() {
              var graphPath = LineSeries.prototype.getGraphPath.call(this), i = graphPath.length + 1;
              while (i--) {
                if ((i === graphPath.length || graphPath[i][0] === "M") && i > 0) {
                  graphPath.splice(i, 0, ["Z"]);
                }
              }
              this.areaPath = graphPath;
              return graphPath;
            };
            PolygonSeries2.prototype.drawGraph = function() {
              this.options.fillColor = this.color;
              AreaSeries.prototype.drawGraph.call(this);
            };
            PolygonSeries2.defaultOptions = merge(ScatterSeries.defaultOptions, {
              marker: {
                enabled: false,
                states: {
                  hover: {
                    enabled: false
                  }
                }
              },
              stickyTracking: false,
              tooltip: {
                followPointer: true,
                pointFormat: ""
              },
              trackByArea: true
            });
            return PolygonSeries2;
          })(ScatterSeries)
        );
        extend(PolygonSeries.prototype, {
          type: "polygon",
          drawLegendSymbol: LegendSymbol.drawRectangle,
          drawTracker: Series.prototype.drawTracker,
          setStackedPoints: noop
          // No stacking points on polygons (#5310)
        });
        SeriesRegistry.registerSeriesType("polygon", PolygonSeries);
        "";
        return PolygonSeries;
      });
      _registerModule(_modules, "Core/Axis/WaterfallAxis.js", [_modules["Core/Axis/Stacking/StackItem.js"], _modules["Core/Utilities.js"]], function(StackItem, U) {
        var addEvent = U.addEvent, objectEach = U.objectEach;
        var WaterfallAxis;
        (function(WaterfallAxis2) {
          var Composition = (
            /** @class */
            (function() {
              function Composition2(axis) {
                this.axis = axis;
                this.stacks = {
                  changed: false
                };
              }
              Composition2.prototype.renderStackTotals = function() {
                var yAxis = this.axis, waterfallStacks = yAxis.waterfall.stacks, stackTotalGroup = yAxis.stacking && yAxis.stacking.stackTotalGroup, dummyStackItem = new StackItem(
                  yAxis,
                  yAxis.options.stackLabels || {},
                  false,
                  0,
                  void 0
                );
                this.dummyStackItem = dummyStackItem;
                if (stackTotalGroup) {
                  objectEach(waterfallStacks, function(type) {
                    objectEach(type, function(stackItem, key) {
                      dummyStackItem.total = stackItem.stackTotal;
                      dummyStackItem.x = +key;
                      if (stackItem.label) {
                        dummyStackItem.label = stackItem.label;
                      }
                      StackItem.prototype.render.call(dummyStackItem, stackTotalGroup);
                      stackItem.label = dummyStackItem.label;
                      delete dummyStackItem.label;
                    });
                  });
                }
                dummyStackItem.total = null;
              };
              return Composition2;
            })()
          );
          WaterfallAxis2.Composition = Composition;
          function compose(AxisClass, ChartClass) {
            addEvent(AxisClass, "init", onInit);
            addEvent(AxisClass, "afterBuildStacks", onAfterBuildStacks);
            addEvent(AxisClass, "afterRender", onAfterRender);
            addEvent(ChartClass, "beforeRedraw", onBeforeRedraw);
          }
          WaterfallAxis2.compose = compose;
          function onAfterBuildStacks() {
            var axis = this;
            var stacks = axis.waterfall.stacks;
            if (stacks) {
              stacks.changed = false;
              delete stacks.alreadyChanged;
            }
          }
          function onAfterRender() {
            var axis = this;
            var stackLabelOptions = axis.options.stackLabels;
            if (stackLabelOptions && stackLabelOptions.enabled && axis.waterfall.stacks) {
              axis.waterfall.renderStackTotals();
            }
          }
          function onBeforeRedraw() {
            var axes = this.axes, series = this.series, i = series.length;
            while (i--) {
              if (series[i].options.stacking) {
                axes.forEach(function(axis) {
                  if (!axis.isXAxis) {
                    axis.waterfall.stacks.changed = true;
                  }
                });
                i = 0;
              }
            }
          }
          function onInit() {
            var axis = this;
            if (!axis.waterfall) {
              axis.waterfall = new Composition(axis);
            }
          }
        })(WaterfallAxis || (WaterfallAxis = {}));
        return WaterfallAxis;
      });
      _registerModule(_modules, "Series/Waterfall/WaterfallPoint.js", [_modules["Series/Column/ColumnSeries.js"], _modules["Core/Series/Point.js"], _modules["Core/Utilities.js"]], function(ColumnSeries, Point, U) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var isNumber = U.isNumber;
        var WaterfallPoint = (
          /** @class */
          (function(_super) {
            __extends(WaterfallPoint2, _super);
            function WaterfallPoint2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.options = void 0;
              _this.series = void 0;
              return _this;
            }
            WaterfallPoint2.prototype.getClassName = function() {
              var className = Point.prototype.getClassName.call(this);
              if (this.isSum) {
                className += " highcharts-sum";
              } else if (this.isIntermediateSum) {
                className += " highcharts-intermediate-sum";
              }
              return className;
            };
            WaterfallPoint2.prototype.isValid = function() {
              return isNumber(this.y) || this.isSum || Boolean(this.isIntermediateSum);
            };
            return WaterfallPoint2;
          })(ColumnSeries.prototype.pointClass)
        );
        return WaterfallPoint;
      });
      _registerModule(_modules, "Series/Waterfall/WaterfallSeries.js", [_modules["Core/Axis/Axis.js"], _modules["Core/Chart/Chart.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"], _modules["Core/Axis/WaterfallAxis.js"], _modules["Series/Waterfall/WaterfallPoint.js"]], function(Axis, Chart, SeriesRegistry, U, WaterfallAxis, WaterfallPoint) {
        var __extends = this && this.__extends || /* @__PURE__ */ (function() {
          var extendStatics = function(d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
              d2.__proto__ = b2;
            } || function(d2, b2) {
              for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
            };
            return extendStatics(d, b);
          };
          return function(d, b) {
            extendStatics(d, b);
            function __() {
              this.constructor = d;
            }
            d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
          };
        })();
        var _a = SeriesRegistry.seriesTypes, ColumnSeries = _a.column, LineSeries = _a.line;
        var arrayMax = U.arrayMax, arrayMin = U.arrayMin, correctFloat = U.correctFloat, extend = U.extend, isNumber = U.isNumber, merge = U.merge, objectEach = U.objectEach, pick = U.pick;
        function ownProp(obj, key) {
          return Object.hasOwnProperty.call(obj, key);
        }
        var WaterfallSeries = (
          /** @class */
          (function(_super) {
            __extends(WaterfallSeries2, _super);
            function WaterfallSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.chart = void 0;
              _this.data = void 0;
              _this.options = void 0;
              _this.points = void 0;
              _this.stackedYNeg = void 0;
              _this.stackedYPos = void 0;
              _this.stackKey = void 0;
              _this.xData = void 0;
              _this.yAxis = void 0;
              _this.yData = void 0;
              return _this;
            }
            WaterfallSeries2.prototype.generatePoints = function() {
              ColumnSeries.prototype.generatePoints.apply(this);
              for (var i = 0, len = this.points.length; i < len; i++) {
                var point = this.points[i], y = this.processedYData[i];
                if (isNumber(y) && (point.isIntermediateSum || point.isSum)) {
                  point.y = correctFloat(y);
                }
              }
            };
            WaterfallSeries2.prototype.translate = function() {
              var series = this, options = series.options, yAxis = series.yAxis, minPointLength = pick(options.minPointLength, 5), halfMinPointLength = minPointLength / 2, threshold = options.threshold || 0, stacking = options.stacking, actualStack = yAxis.waterfall.stacks[series.stackKey];
              var previousIntermediate = threshold, previousY = threshold, y, total, yPos, hPos;
              ColumnSeries.prototype.translate.apply(series);
              var points = series.points;
              for (var i = 0; i < points.length; i++) {
                var point = points[i], yValue = series.processedYData[i], shapeArgs = point.shapeArgs;
                if (!shapeArgs || !isNumber(yValue)) {
                  continue;
                }
                var range = [
                  0,
                  yValue
                ], pointY = point.y;
                if (stacking) {
                  if (actualStack) {
                    var actualStackX = actualStack[i];
                    if (stacking === "overlap") {
                      total = actualStackX.stackState[actualStackX.stateIndex--];
                      y = pointY >= 0 ? total : total - pointY;
                      if (ownProp(actualStackX, "absolutePos")) {
                        delete actualStackX.absolutePos;
                      }
                      if (ownProp(actualStackX, "absoluteNeg")) {
                        delete actualStackX.absoluteNeg;
                      }
                    } else {
                      if (pointY >= 0) {
                        total = actualStackX.threshold + actualStackX.posTotal;
                        actualStackX.posTotal -= pointY;
                        y = total;
                      } else {
                        total = actualStackX.threshold + actualStackX.negTotal;
                        actualStackX.negTotal -= pointY;
                        y = total - pointY;
                      }
                      if (!actualStackX.posTotal) {
                        if (isNumber(actualStackX.absolutePos) && ownProp(actualStackX, "absolutePos")) {
                          actualStackX.posTotal = actualStackX.absolutePos;
                          delete actualStackX.absolutePos;
                        }
                      }
                      if (!actualStackX.negTotal) {
                        if (isNumber(actualStackX.absoluteNeg) && ownProp(actualStackX, "absoluteNeg")) {
                          actualStackX.negTotal = actualStackX.absoluteNeg;
                          delete actualStackX.absoluteNeg;
                        }
                      }
                    }
                    if (!point.isSum) {
                      actualStackX.connectorThreshold = actualStackX.threshold + actualStackX.stackTotal;
                    }
                    if (yAxis.reversed) {
                      yPos = pointY >= 0 ? y - pointY : y + pointY;
                      hPos = y;
                    } else {
                      yPos = y;
                      hPos = y - pointY;
                    }
                    point.below = yPos <= threshold;
                    shapeArgs.y = yAxis.translate(yPos, false, true, false, true);
                    shapeArgs.height = Math.abs(shapeArgs.y - yAxis.translate(hPos, false, true, false, true));
                    var dummyStackItem = yAxis.waterfall.dummyStackItem;
                    if (dummyStackItem) {
                      dummyStackItem.x = i;
                      dummyStackItem.label = actualStack[i].label;
                      dummyStackItem.setOffset(series.pointXOffset || 0, series.barW || 0, series.stackedYNeg[i], series.stackedYPos[i], void 0, this.xAxis);
                    }
                  }
                } else {
                  y = Math.max(previousY, previousY + pointY) + range[0];
                  shapeArgs.y = yAxis.translate(y, false, true, false, true);
                  if (point.isSum) {
                    shapeArgs.y = yAxis.translate(range[1], false, true, false, true);
                    shapeArgs.height = Math.min(yAxis.translate(range[0], false, true, false, true), yAxis.len) - shapeArgs.y;
                    point.below = range[1] <= threshold;
                  } else if (point.isIntermediateSum) {
                    if (pointY >= 0) {
                      yPos = range[1] + previousIntermediate;
                      hPos = previousIntermediate;
                    } else {
                      yPos = previousIntermediate;
                      hPos = range[1] + previousIntermediate;
                    }
                    if (yAxis.reversed) {
                      yPos ^= hPos;
                      hPos ^= yPos;
                      yPos ^= hPos;
                    }
                    shapeArgs.y = yAxis.translate(yPos, false, true, false, true);
                    shapeArgs.height = Math.abs(shapeArgs.y - Math.min(yAxis.translate(hPos, false, true, false, true), yAxis.len));
                    previousIntermediate += range[1];
                    point.below = yPos <= threshold;
                  } else {
                    shapeArgs.height = yValue > 0 ? yAxis.translate(previousY, false, true, false, true) - shapeArgs.y : yAxis.translate(previousY, false, true, false, true) - yAxis.translate(previousY - yValue, false, true, false, true);
                    previousY += yValue;
                    point.below = previousY < threshold;
                  }
                  if (shapeArgs.height < 0) {
                    shapeArgs.y += shapeArgs.height;
                    shapeArgs.height *= -1;
                  }
                }
                point.plotY = shapeArgs.y = Math.round(shapeArgs.y || 0) - series.borderWidth % 2 / 2;
                shapeArgs.height = Math.max(Math.round(shapeArgs.height || 0), 1e-3);
                point.yBottom = shapeArgs.y + shapeArgs.height;
                if (shapeArgs.height <= minPointLength && !point.isNull) {
                  shapeArgs.height = minPointLength;
                  shapeArgs.y -= halfMinPointLength;
                  point.plotY = shapeArgs.y;
                  if (point.y < 0) {
                    point.minPointLengthOffset = -halfMinPointLength;
                  } else {
                    point.minPointLengthOffset = halfMinPointLength;
                  }
                } else {
                  if (point.isNull) {
                    shapeArgs.width = 0;
                  }
                  point.minPointLengthOffset = 0;
                }
                var tooltipY = point.plotY + (point.negative ? shapeArgs.height : 0);
                if (point.below) {
                  point.plotY += shapeArgs.height;
                }
                if (point.tooltipPos) {
                  if (series.chart.inverted) {
                    point.tooltipPos[0] = yAxis.len - tooltipY;
                  } else {
                    point.tooltipPos[1] = tooltipY;
                  }
                }
                point.isInside = this.isPointInside(point);
              }
            };
            WaterfallSeries2.prototype.processData = function(force) {
              var series = this, options = series.options, yData = series.yData, points = options.data, point, dataLength = yData.length, threshold = options.threshold || 0, subSum, sum, dataMin, dataMax, y, i;
              sum = subSum = dataMin = dataMax = 0;
              for (i = 0; i < dataLength; i++) {
                y = yData[i];
                point = points && points[i] ? points[i] : {};
                if (y === "sum" || point.isSum) {
                  yData[i] = correctFloat(sum);
                } else if (y === "intermediateSum" || point.isIntermediateSum) {
                  yData[i] = correctFloat(subSum);
                  subSum = 0;
                } else {
                  sum += y;
                  subSum += y;
                }
                dataMin = Math.min(sum, dataMin);
                dataMax = Math.max(sum, dataMax);
              }
              _super.prototype.processData.call(this, force);
              if (!options.stacking) {
                series.dataMin = dataMin + threshold;
                series.dataMax = dataMax;
              }
              return;
            };
            WaterfallSeries2.prototype.toYData = function(pt) {
              if (pt.isSum) {
                return "sum";
              }
              if (pt.isIntermediateSum) {
                return "intermediateSum";
              }
              return pt.y;
            };
            WaterfallSeries2.prototype.updateParallelArrays = function(point, i) {
              _super.prototype.updateParallelArrays.call(this, point, i);
              if (this.yData[0] === "sum" || this.yData[0] === "intermediateSum") {
                this.yData[0] = null;
              }
            };
            WaterfallSeries2.prototype.pointAttribs = function(point, state) {
              var upColor = this.options.upColor;
              if (upColor && !point.options.color) {
                point.color = point.y > 0 ? upColor : void 0;
              }
              var attr = ColumnSeries.prototype.pointAttribs.call(
                this,
                point,
                state
              );
              delete attr.dashstyle;
              return attr;
            };
            WaterfallSeries2.prototype.getGraphPath = function() {
              return [["M", 0, 0]];
            };
            WaterfallSeries2.prototype.getCrispPath = function() {
              var data = this.data, yAxis = this.yAxis, length = data.length, graphNormalizer = Math.round(this.graph.strokeWidth()) % 2 / 2, borderNormalizer = Math.round(this.borderWidth) % 2 / 2, reversedXAxis = this.xAxis.reversed, reversedYAxis = this.yAxis.reversed, stacking = this.options.stacking, path = [], connectorThreshold, prevStack, prevStackX, prevPoint, yPos, isPos, prevArgs, pointArgs, i;
              for (i = 1; i < length; i++) {
                pointArgs = data[i].shapeArgs;
                prevPoint = data[i - 1];
                prevArgs = data[i - 1].shapeArgs;
                prevStack = yAxis.waterfall.stacks[this.stackKey];
                isPos = prevPoint.y > 0 ? -prevArgs.height : 0;
                if (prevStack && prevArgs && pointArgs) {
                  prevStackX = prevStack[i - 1];
                  if (stacking) {
                    connectorThreshold = prevStackX.connectorThreshold;
                    yPos = Math.round(yAxis.translate(connectorThreshold, false, true, false, true) + (reversedYAxis ? isPos : 0)) - graphNormalizer;
                  } else {
                    yPos = prevArgs.y + prevPoint.minPointLengthOffset + borderNormalizer - graphNormalizer;
                  }
                  path.push([
                    "M",
                    (prevArgs.x || 0) + (reversedXAxis ? 0 : prevArgs.width || 0),
                    yPos
                  ], [
                    "L",
                    (pointArgs.x || 0) + (reversedXAxis ? pointArgs.width || 0 : 0),
                    yPos
                  ]);
                }
                if (prevArgs && path.length && (!stacking && prevPoint.y < 0 && !reversedYAxis || prevPoint.y > 0 && reversedYAxis)) {
                  var nextLast = path[path.length - 2];
                  if (nextLast && typeof nextLast[2] === "number") {
                    nextLast[2] += prevArgs.height || 0;
                  }
                  var last = path[path.length - 1];
                  if (last && typeof last[2] === "number") {
                    last[2] += prevArgs.height || 0;
                  }
                }
              }
              return path;
            };
            WaterfallSeries2.prototype.drawGraph = function() {
              LineSeries.prototype.drawGraph.call(this);
              if (this.graph) {
                this.graph.attr({
                  d: this.getCrispPath()
                });
              }
            };
            WaterfallSeries2.prototype.setStackedPoints = function() {
              var series = this, options = series.options, waterfallStacks = series.yAxis.waterfall.stacks, seriesThreshold = options.threshold || 0, stackThreshold = seriesThreshold, interSum = stackThreshold, stackKey = series.stackKey, xData = series.xData, xLength = xData.length, actualStackX, totalYVal, actualSum, prevSum, statesLen, posTotal, negTotal, xPoint, yVal, x, alreadyChanged, changed;
              function calculateStackState(firstS, nextS, sInx, sOff) {
                if (actualStackX) {
                  if (!statesLen) {
                    actualStackX.stackState[0] = firstS;
                    statesLen = actualStackX.stackState.length;
                  } else {
                    for (sInx; sInx < statesLen; sInx++) {
                      actualStackX.stackState[sInx] += sOff;
                    }
                  }
                  actualStackX.stackState.push(actualStackX.stackState[statesLen - 1] + nextS);
                }
              }
              series.yAxis.stacking.usePercentage = false;
              totalYVal = actualSum = prevSum = stackThreshold;
              if (series.visible || !series.chart.options.chart.ignoreHiddenSeries) {
                changed = waterfallStacks.changed;
                alreadyChanged = waterfallStacks.alreadyChanged;
                if (alreadyChanged && alreadyChanged.indexOf(stackKey) < 0) {
                  changed = true;
                }
                if (!waterfallStacks[stackKey]) {
                  waterfallStacks[stackKey] = {};
                }
                var actualStack = waterfallStacks[stackKey];
                if (actualStack) {
                  for (var i = 0; i < xLength; i++) {
                    x = xData[i];
                    if (!actualStack[x] || changed) {
                      actualStack[x] = {
                        negTotal: 0,
                        posTotal: 0,
                        stackTotal: 0,
                        threshold: 0,
                        stateIndex: 0,
                        stackState: [],
                        label: changed && actualStack[x] ? actualStack[x].label : void 0
                      };
                    }
                    actualStackX = actualStack[x];
                    yVal = series.yData[i];
                    if (yVal >= 0) {
                      actualStackX.posTotal += yVal;
                    } else {
                      actualStackX.negTotal += yVal;
                    }
                    xPoint = options.data[i];
                    posTotal = actualStackX.absolutePos = actualStackX.posTotal;
                    negTotal = actualStackX.absoluteNeg = actualStackX.negTotal;
                    actualStackX.stackTotal = posTotal + negTotal;
                    statesLen = actualStackX.stackState.length;
                    if (xPoint && xPoint.isIntermediateSum) {
                      calculateStackState(prevSum, actualSum, 0, prevSum);
                      prevSum = actualSum;
                      actualSum = seriesThreshold;
                      stackThreshold ^= interSum;
                      interSum ^= stackThreshold;
                      stackThreshold ^= interSum;
                    } else if (xPoint && xPoint.isSum) {
                      calculateStackState(seriesThreshold, totalYVal, statesLen, 0);
                      stackThreshold = seriesThreshold;
                    } else {
                      calculateStackState(stackThreshold, yVal, 0, totalYVal);
                      if (xPoint) {
                        totalYVal += yVal;
                        actualSum += yVal;
                      }
                    }
                    actualStackX.stateIndex++;
                    actualStackX.threshold = stackThreshold;
                    stackThreshold += actualStackX.stackTotal;
                  }
                }
                waterfallStacks.changed = false;
                if (!waterfallStacks.alreadyChanged) {
                  waterfallStacks.alreadyChanged = [];
                }
                waterfallStacks.alreadyChanged.push(stackKey);
              }
            };
            WaterfallSeries2.prototype.getExtremes = function() {
              var stacking = this.options.stacking, yAxis, waterfallStacks, stackedYNeg, stackedYPos;
              if (stacking) {
                yAxis = this.yAxis;
                waterfallStacks = yAxis.waterfall.stacks;
                stackedYNeg = this.stackedYNeg = [];
                stackedYPos = this.stackedYPos = [];
                if (stacking === "overlap") {
                  objectEach(waterfallStacks[this.stackKey], function(stackX) {
                    stackedYNeg.push(arrayMin(stackX.stackState));
                    stackedYPos.push(arrayMax(stackX.stackState));
                  });
                } else {
                  objectEach(waterfallStacks[this.stackKey], function(stackX) {
                    stackedYNeg.push(stackX.negTotal + stackX.threshold);
                    stackedYPos.push(stackX.posTotal + stackX.threshold);
                  });
                }
                return {
                  dataMin: arrayMin(stackedYNeg),
                  dataMax: arrayMax(stackedYPos)
                };
              }
              return {
                dataMin: this.dataMin,
                dataMax: this.dataMax
              };
            };
            WaterfallSeries2.defaultOptions = merge(ColumnSeries.defaultOptions, {
              /**
               * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @apioption plotOptions.waterfall.color
               */
              /**
               * The color used specifically for positive point columns. When not
               * specified, the general series color is used.
               *
               * In styled mode, the waterfall colors can be set with the
               * `.highcharts-point-negative`, `.highcharts-sum` and
               * `.highcharts-intermediate-sum` classes.
               *
               * @sample {highcharts} highcharts/demo/waterfall/
               *         Waterfall
               *
               * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @product   highcharts
               * @apioption plotOptions.waterfall.upColor
               */
              dataLabels: {
                inside: true
              },
              /**
               * The width of the line connecting waterfall columns.
               *
               * @product highcharts
               */
              lineWidth: 1,
              /**
               * The color of the line that connects columns in a waterfall series.
               *
               * In styled mode, the stroke can be set with the `.highcharts-graph`
               * class.
               *
               * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @since   3.0
               * @product highcharts
               */
              lineColor: "#333333",
              /**
               * A name for the dash style to use for the line connecting the columns
               * of the waterfall series. Possible values: Dash, DashDot, Dot,
               * LongDash, LongDashDot, LongDashDotDot, ShortDash, ShortDashDot,
               * ShortDashDotDot, ShortDot, Solid
               *
               * In styled mode, the stroke dash-array can be set with the
               * `.highcharts-graph` class.
               *
               * @type    {Highcharts.DashStyleValue}
               * @since   3.0
               * @product highcharts
               */
              dashStyle: "Dot",
              /**
               * The color of the border of each waterfall column.
               *
               * In styled mode, the border stroke can be set with the
               * `.highcharts-point` class.
               *
               * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @since   3.0
               * @product highcharts
               */
              borderColor: "#333333",
              states: {
                hover: {
                  lineWidthPlus: 0
                  // #3126
                }
              }
            });
            return WaterfallSeries2;
          })(ColumnSeries)
        );
        extend(WaterfallSeries.prototype, {
          getZonesGraphs: LineSeries.prototype.getZonesGraphs,
          pointValKey: "y",
          // Property needed to prevent lines between the columns from disappearing
          // when negativeColor is used.
          showLine: true,
          pointClass: WaterfallPoint
        });
        SeriesRegistry.registerSeriesType("waterfall", WaterfallSeries);
        WaterfallAxis.compose(Axis, Chart);
        "";
        return WaterfallSeries;
      });
      _registerModule(_modules, "Core/Axis/RadialAxis.js", [_modules["Core/Axis/AxisDefaults.js"], _modules["Core/Defaults.js"], _modules["Core/Globals.js"], _modules["Core/Utilities.js"]], function(AxisDefaults, D, H, U) {
        var defaultOptions = D.defaultOptions;
        var noop = H.noop;
        var addEvent = U.addEvent, correctFloat = U.correctFloat, defined = U.defined, extend = U.extend, fireEvent = U.fireEvent, merge = U.merge, pick = U.pick, relativeLength = U.relativeLength, wrap = U.wrap;
        var RadialAxis;
        (function(RadialAxis2) {
          var composedClasses = [];
          var defaultCircularOptions = {
            gridLineWidth: 1,
            labels: {
              align: void 0,
              distance: 15,
              x: 0,
              y: void 0,
              style: {
                textOverflow: "none"
                // wrap lines by default (#7248)
              }
            },
            maxPadding: 0,
            minPadding: 0,
            showLastLabel: false,
            tickLength: 0
          };
          var defaultRadialGaugeOptions = {
            labels: {
              align: "center",
              x: 0,
              y: void 0
              // auto
            },
            minorGridLineWidth: 0,
            minorTickInterval: "auto",
            minorTickLength: 10,
            minorTickPosition: "inside",
            minorTickWidth: 1,
            tickLength: 10,
            tickPosition: "inside",
            tickWidth: 2,
            title: {
              rotation: 0
            },
            zIndex: 2
            // behind dials, points in the series group
          };
          var defaultRadialOptions = {
            /**
             * In a polar chart, this is the angle of the Y axis in degrees, where
             * 0 is up and 90 is right. The angle determines the position of the
             * axis line and the labels, though the coordinate system is unaffected.
             * Since v8.0.0 this option is also applicable for X axis (inverted
             * polar).
             *
             * @sample {highcharts} highcharts/xaxis/angle/
             *         Custom X axis' angle on inverted polar chart
             * @sample {highcharts} highcharts/yaxis/angle/
             *         Dual axis polar chart
             *
             * @type      {number}
             * @default   0
             * @since     4.2.7
             * @product   highcharts
             * @apioption xAxis.angle
             */
            /**
             * Polar charts only. Whether the grid lines should draw as a polygon
             * with straight lines between categories, or as circles. Can be either
             * `circle` or `polygon`. Since v8.0.0 this option is also applicable
             * for X axis (inverted polar).
             *
             * @sample {highcharts} highcharts/demo/polar-spider/
             *         Polygon grid lines
             * @sample {highcharts} highcharts/xaxis/gridlineinterpolation/
             *         Circle and polygon on inverted polar
             * @sample {highcharts} highcharts/yaxis/gridlineinterpolation/
             *         Circle and polygon
             *
             * @type       {string}
             * @product    highcharts
             * @validvalue ["circle", "polygon"]
             * @apioption  xAxis.gridLineInterpolation
             */
            gridLineInterpolation: "circle",
            gridLineWidth: 1,
            labels: {
              align: "right",
              x: -3,
              y: -2
            },
            showLastLabel: false,
            title: {
              x: 4,
              text: null,
              rotation: 90
            }
          };
          function beforeSetTickPositions() {
            this.autoConnect = this.isCircular && typeof pick(this.userMax, this.options.max) === "undefined" && correctFloat(this.endAngleRad - this.startAngleRad) === correctFloat(2 * Math.PI);
            if (!this.isCircular && this.chart.inverted) {
              this.max++;
            }
            if (this.autoConnect) {
              this.max += this.categories && 1 || this.pointRange || this.closestPointRange || 0;
            }
          }
          function compose(AxisClass, TickClass) {
            if (composedClasses.indexOf(AxisClass) === -1) {
              composedClasses.push(AxisClass);
              addEvent(AxisClass, "afterInit", onAxisAfterInit);
              addEvent(AxisClass, "autoLabelAlign", onAxisAutoLabelAlign);
              addEvent(AxisClass, "destroy", onAxisDestroy);
              addEvent(AxisClass, "init", onAxisInit);
              addEvent(AxisClass, "initialAxisTranslation", onAxisInitialAxisTranslation);
            }
            if (composedClasses.indexOf(TickClass) === -1) {
              composedClasses.push(TickClass);
              addEvent(TickClass, "afterGetLabelPosition", onTickAfterGetLabelPosition);
              addEvent(TickClass, "afterGetPosition", onTickAfterGetPosition);
              wrap(TickClass.prototype, "getMarkPath", wrapTickGetMarkPath);
            }
            return AxisClass;
          }
          RadialAxis2.compose = compose;
          function createLabelCollector() {
            var _this = this;
            return function() {
              if (_this.isRadial && _this.tickPositions && // undocumented option for now, but working
              _this.options.labels && _this.options.labels.allowOverlap !== true) {
                return _this.tickPositions.map(function(pos) {
                  return _this.ticks[pos] && _this.ticks[pos].label;
                }).filter(function(label) {
                  return Boolean(label);
                });
              }
            };
          }
          function createLabelCollectorHidden() {
            return noop;
          }
          function getCrosshairPosition(options, x1, y1) {
            var center = this.pane.center;
            var value = options.value, shapeArgs, end, x2, y2;
            if (this.isCircular) {
              if (!defined(value)) {
                x2 = options.chartX || 0;
                y2 = options.chartY || 0;
                value = this.translate(Math.atan2(y2 - y1, x2 - x1) - this.startAngleRad, true);
              } else if (options.point) {
                shapeArgs = options.point.shapeArgs || {};
                if (shapeArgs.start) {
                  value = this.chart.inverted ? this.translate(options.point.rectPlotY, true) : options.point.x;
                }
              }
              end = this.getPosition(value);
              x2 = end.x;
              y2 = end.y;
            } else {
              if (!defined(value)) {
                x2 = options.chartX;
                y2 = options.chartY;
              }
              if (defined(x2) && defined(y2)) {
                y1 = center[1] + this.chart.plotTop;
                value = this.translate(Math.min(Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)), center[2] / 2) - center[3] / 2, true);
              }
            }
            return [value, x2 || 0, y2 || 0];
          }
          function getLinePath(_lineWidth, radius, innerRadius) {
            var center = this.pane.center, chart = this.chart, left = this.left || 0, top = this.top || 0;
            var end, r = pick(
              radius,
              center[2] / 2 - this.offset
            ), path;
            if (typeof innerRadius === "undefined") {
              innerRadius = this.horiz ? 0 : this.center && -this.center[3] / 2;
            }
            if (innerRadius) {
              r += innerRadius;
            }
            if (this.isCircular || typeof radius !== "undefined") {
              path = this.chart.renderer.symbols.arc(left + center[0], top + center[1], r, r, {
                start: this.startAngleRad,
                end: this.endAngleRad,
                open: true,
                innerR: 0
              });
              path.xBounds = [left + center[0]];
              path.yBounds = [top + center[1] - r];
            } else {
              end = this.postTranslate(this.angleRad, r);
              path = [
                [
                  "M",
                  this.center[0] + chart.plotLeft,
                  this.center[1] + chart.plotTop
                ],
                ["L", end.x, end.y]
              ];
            }
            return path;
          }
          function getOffset() {
            var axisProto = this.constructor.prototype;
            axisProto.getOffset.call(this);
            this.chart.axisOffset[this.side] = 0;
          }
          function getPlotBandPath(from, to, options) {
            var chart = this.chart, radiusToPixels = function(radius) {
              if (typeof radius === "string") {
                var r = parseInt(radius, 10);
                if (percentRegex.test(radius)) {
                  r = r * fullRadius / 100;
                }
                return r;
              }
              return radius;
            }, center = this.center, startAngleRad = this.startAngleRad, fullRadius = center[2] / 2, offset = Math.min(this.offset, 0), left = this.left || 0, top = this.top || 0, percentRegex = /%$/, isCircular = this.isCircular;
            var start, end, angle, xOnPerimeter, open, path, outerRadius = pick(
              radiusToPixels(options.outerRadius),
              fullRadius
            ), innerRadius = radiusToPixels(options.innerRadius), thickness = pick(radiusToPixels(options.thickness), 10);
            if (this.options.gridLineInterpolation === "polygon") {
              path = this.getPlotLinePath({ value: from }).concat(this.getPlotLinePath({ value: to, reverse: true }));
            } else {
              from = Math.max(from, this.min);
              to = Math.min(to, this.max);
              var transFrom = this.translate(from), transTo = this.translate(to);
              if (!isCircular) {
                outerRadius = transFrom || 0;
                innerRadius = transTo || 0;
              }
              if (options.shape === "circle" || !isCircular) {
                start = -Math.PI / 2;
                end = Math.PI * 1.5;
                open = true;
              } else {
                start = startAngleRad + (transFrom || 0);
                end = startAngleRad + (transTo || 0);
              }
              outerRadius -= offset;
              thickness -= offset;
              path = chart.renderer.symbols.arc(left + center[0], top + center[1], outerRadius, outerRadius, {
                // Math is for reversed yAxis (#3606)
                start: Math.min(start, end),
                end: Math.max(start, end),
                innerR: pick(innerRadius, outerRadius - thickness),
                open
              });
              if (isCircular) {
                angle = (end + start) / 2;
                xOnPerimeter = left + center[0] + center[2] / 2 * Math.cos(angle);
                path.xBounds = angle > -Math.PI / 2 && angle < Math.PI / 2 ? (
                  // Right hemisphere
                  [xOnPerimeter, chart.plotWidth]
                ) : (
                  // Left hemisphere
                  [0, xOnPerimeter]
                );
                path.yBounds = [
                  top + center[1] + center[2] / 2 * Math.sin(angle)
                ];
                path.yBounds[0] += angle > -Math.PI && angle < 0 || angle > Math.PI ? -10 : 10;
              }
            }
            return path;
          }
          function getPlotLinePath(options) {
            var _this = this;
            var center = this.pane.center, chart = this.chart, inverted = chart.inverted, reverse = options.reverse, background = this.pane.options.background ? this.pane.options.background[0] || this.pane.options.background : {}, innerRadius = background.innerRadius || "0%", outerRadius = background.outerRadius || "100%", x1 = center[0] + chart.plotLeft, y1 = center[1] + chart.plotTop, height = this.height, isCrosshair = options.isCrosshair, paneInnerR = center[3] / 2;
            var value = options.value, innerRatio, distance, a, b, otherAxis, xy, tickPositions, crossPos, path;
            var end = this.getPosition(value);
            var x2 = end.x, y2 = end.y;
            if (isCrosshair) {
              crossPos = this.getCrosshairPosition(options, x1, y1);
              value = crossPos[0];
              x2 = crossPos[1];
              y2 = crossPos[2];
            }
            if (this.isCircular) {
              distance = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
              a = typeof innerRadius === "string" ? relativeLength(innerRadius, 1) : innerRadius / distance;
              b = typeof outerRadius === "string" ? relativeLength(outerRadius, 1) : outerRadius / distance;
              if (center && paneInnerR) {
                innerRatio = paneInnerR / distance;
                if (a < innerRatio) {
                  a = innerRatio;
                }
                if (b < innerRatio) {
                  b = innerRatio;
                }
              }
              path = [
                ["M", x1 + a * (x2 - x1), y1 - a * (y1 - y2)],
                ["L", x2 - (1 - b) * (x2 - x1), y2 + (1 - b) * (y1 - y2)]
              ];
            } else {
              value = this.translate(value);
              if (value) {
                if (value < 0 || value > height) {
                  value = 0;
                }
              }
              if (this.options.gridLineInterpolation === "circle") {
                path = this.getLinePath(0, value, paneInnerR);
              } else {
                path = [];
                chart[inverted ? "yAxis" : "xAxis"].forEach(function(a2) {
                  if (a2.pane === _this.pane) {
                    otherAxis = a2;
                  }
                });
                if (otherAxis) {
                  tickPositions = otherAxis.tickPositions;
                  if (otherAxis.autoConnect) {
                    tickPositions = tickPositions.concat([tickPositions[0]]);
                  }
                  if (reverse) {
                    tickPositions = tickPositions.slice().reverse();
                  }
                  if (value) {
                    value += paneInnerR;
                  }
                  for (var i = 0; i < tickPositions.length; i++) {
                    xy = otherAxis.getPosition(tickPositions[i], value);
                    path.push(i ? ["L", xy.x, xy.y] : ["M", xy.x, xy.y]);
                  }
                }
              }
            }
            return path;
          }
          function getPosition(value, length) {
            var translatedVal = this.translate(value);
            return this.postTranslate(
              this.isCircular ? translatedVal : this.angleRad,
              // #2848
              // In case when translatedVal is negative, the 0 value must be
              // used instead, in order to deal with lines and labels that
              // fall out of the visible range near the center of a pane
              pick(this.isCircular ? length : translatedVal < 0 ? 0 : translatedVal, this.center[2] / 2) - this.offset
            );
          }
          function getTitlePosition() {
            var center = this.center, chart = this.chart, titleOptions = this.options.title;
            return {
              x: chart.plotLeft + center[0] + (titleOptions.x || 0),
              y: chart.plotTop + center[1] - {
                high: 0.5,
                middle: 0.25,
                low: 0
              }[titleOptions.align] * center[2] + (titleOptions.y || 0)
            };
          }
          function modify(axis) {
            axis.beforeSetTickPositions = beforeSetTickPositions;
            axis.createLabelCollector = createLabelCollector;
            axis.getCrosshairPosition = getCrosshairPosition;
            axis.getLinePath = getLinePath;
            axis.getOffset = getOffset;
            axis.getPlotBandPath = getPlotBandPath;
            axis.getPlotLinePath = getPlotLinePath;
            axis.getPosition = getPosition;
            axis.getTitlePosition = getTitlePosition;
            axis.postTranslate = postTranslate;
            axis.setAxisSize = setAxisSize;
            axis.setAxisTranslation = setAxisTranslation;
            axis.setOptions = setOptions;
          }
          function modifyAsHidden(radialAxis) {
            radialAxis.isHidden = true;
            radialAxis.createLabelCollector = createLabelCollectorHidden;
            radialAxis.getOffset = noop;
            radialAxis.redraw = renderHidden;
            radialAxis.render = renderHidden;
            radialAxis.setScale = noop;
            radialAxis.setCategories = noop;
            radialAxis.setTitle = noop;
          }
          function onAxisAfterInit() {
            var chart = this.chart, options = this.options, isHidden = chart.angular && this.isXAxis, pane = this.pane, paneOptions = pane && pane.options;
            if (!isHidden && pane && (chart.angular || chart.polar)) {
              var fullCircle = Math.PI * 2, start = (pick(paneOptions.startAngle, 0) - 90) * Math.PI / 180, end = (pick(
                paneOptions.endAngle,
                pick(paneOptions.startAngle, 0) + 360
              ) - 90) * Math.PI / 180;
              this.angleRad = (options.angle || 0) * Math.PI / 180;
              this.startAngleRad = start;
              this.endAngleRad = end;
              this.offset = options.offset || 0;
              var normalizedStart = (start % fullCircle + fullCircle) % fullCircle, normalizedEnd = (end % fullCircle + fullCircle) % fullCircle;
              if (normalizedStart > Math.PI) {
                normalizedStart -= fullCircle;
              }
              if (normalizedEnd > Math.PI) {
                normalizedEnd -= fullCircle;
              }
              this.normalizedStartAngleRad = normalizedStart;
              this.normalizedEndAngleRad = normalizedEnd;
            }
          }
          function onAxisAutoLabelAlign(e) {
            if (this.isRadial) {
              e.align = void 0;
              e.preventDefault();
            }
          }
          function onAxisDestroy() {
            if (this.chart && this.chart.labelCollectors) {
              var index = this.labelCollector ? this.chart.labelCollectors.indexOf(this.labelCollector) : -1;
              if (index >= 0) {
                this.chart.labelCollectors.splice(index, 1);
              }
            }
          }
          function onAxisInit(e) {
            var chart = this.chart, inverted = chart.inverted, angular = chart.angular, polar = chart.polar, isX = this.isXAxis, coll = this.coll, isHidden = angular && isX, chartOptions = chart.options, paneIndex = e.userOptions.pane || 0, pane = this.pane = chart.pane && chart.pane[paneIndex];
            var isCircular;
            if (coll === "colorAxis") {
              this.isRadial = false;
              return;
            }
            if (angular) {
              if (isHidden) {
                modifyAsHidden(this);
              } else {
                modify(this);
              }
              isCircular = !isX;
              if (isCircular) {
                this.defaultPolarOptions = defaultRadialGaugeOptions;
              }
            } else if (polar) {
              modify(this);
              isCircular = this.horiz;
              this.defaultPolarOptions = isCircular ? defaultCircularOptions : merge(coll === "xAxis" ? AxisDefaults.defaultXAxisOptions : AxisDefaults.defaultYAxisOptions, defaultRadialOptions);
              if (inverted && coll === "yAxis") {
                this.defaultPolarOptions.stackLabels = AxisDefaults.defaultYAxisOptions.stackLabels;
                this.defaultPolarOptions.reversedStacks = true;
              }
            }
            if (angular || polar) {
              this.isRadial = true;
              if (!this.labelCollector) {
                this.labelCollector = this.createLabelCollector();
              }
              if (this.labelCollector) {
                chart.labelCollectors.push(this.labelCollector);
              }
            } else {
              this.isRadial = false;
            }
            if (pane && isCircular) {
              pane.axis = this;
            }
            this.isCircular = isCircular;
          }
          function onAxisInitialAxisTranslation() {
            if (this.isRadial) {
              this.beforeSetTickPositions();
            }
          }
          function onTickAfterGetLabelPosition(e) {
            var label = this.label;
            if (!label) {
              return;
            }
            var axis = this.axis, labelBBox = label.getBBox(), labelOptions = axis.options.labels, angle = (axis.translate(this.pos) + axis.startAngleRad + Math.PI / 2) / Math.PI * 180 % 360, correctAngle = Math.round(angle), labelYPosCorrection = !defined(labelOptions.y) ? -labelBBox.height * 0.3 : 0;
            var optionsY = labelOptions.y, ret, centerSlot = 20, align = labelOptions.align, labelDir = "end", reducedAngle1 = correctAngle < 0 ? correctAngle + 360 : correctAngle, reducedAngle2 = reducedAngle1, translateY = 0, translateX = 0;
            if (axis.isRadial) {
              ret = axis.getPosition(this.pos, axis.center[2] / 2 + relativeLength(pick(labelOptions.distance, -25), axis.center[2] / 2, -axis.center[2] / 2));
              if (labelOptions.rotation === "auto") {
                label.attr({
                  rotation: angle
                });
              } else if (!defined(optionsY)) {
                optionsY = axis.chart.renderer.fontMetrics(label.styles && label.styles.fontSize).b - labelBBox.height / 2;
              }
              if (!defined(align)) {
                if (axis.isCircular) {
                  if (labelBBox.width > axis.len * axis.tickInterval / (axis.max - axis.min)) {
                    centerSlot = 0;
                  }
                  if (angle > centerSlot && angle < 180 - centerSlot) {
                    align = "left";
                  } else if (angle > 180 + centerSlot && angle < 360 - centerSlot) {
                    align = "right";
                  } else {
                    align = "center";
                  }
                } else {
                  align = "center";
                }
                label.attr({
                  align
                });
              }
              if (align === "auto" && axis.tickPositions.length === 2 && axis.isCircular) {
                if (reducedAngle1 > 90 && reducedAngle1 < 180) {
                  reducedAngle1 = 180 - reducedAngle1;
                } else if (reducedAngle1 > 270 && reducedAngle1 <= 360) {
                  reducedAngle1 = 540 - reducedAngle1;
                }
                if (reducedAngle2 > 180 && reducedAngle2 <= 360) {
                  reducedAngle2 = 360 - reducedAngle2;
                }
                if (axis.pane.options.startAngle === correctAngle || axis.pane.options.startAngle === correctAngle + 360 || axis.pane.options.startAngle === correctAngle - 360) {
                  labelDir = "start";
                }
                if (correctAngle >= -90 && correctAngle <= 90 || correctAngle >= -360 && correctAngle <= -270 || correctAngle >= 270 && correctAngle <= 360) {
                  align = labelDir === "start" ? "right" : "left";
                } else {
                  align = labelDir === "start" ? "left" : "right";
                }
                if (reducedAngle2 > 70 && reducedAngle2 < 110) {
                  align = "center";
                }
                if (reducedAngle1 < 15 || reducedAngle1 >= 180 && reducedAngle1 < 195) {
                  translateY = labelBBox.height * 0.3;
                } else if (reducedAngle1 >= 15 && reducedAngle1 <= 35) {
                  translateY = labelDir === "start" ? 0 : labelBBox.height * 0.75;
                } else if (reducedAngle1 >= 195 && reducedAngle1 <= 215) {
                  translateY = labelDir === "start" ? labelBBox.height * 0.75 : 0;
                } else if (reducedAngle1 > 35 && reducedAngle1 <= 90) {
                  translateY = labelDir === "start" ? -labelBBox.height * 0.25 : labelBBox.height;
                } else if (reducedAngle1 > 215 && reducedAngle1 <= 270) {
                  translateY = labelDir === "start" ? labelBBox.height : -labelBBox.height * 0.25;
                }
                if (reducedAngle2 < 15) {
                  translateX = labelDir === "start" ? -labelBBox.height * 0.15 : labelBBox.height * 0.15;
                } else if (reducedAngle2 > 165 && reducedAngle2 <= 180) {
                  translateX = labelDir === "start" ? labelBBox.height * 0.15 : -labelBBox.height * 0.15;
                }
                label.attr({ align });
                label.translate(translateX, translateY + labelYPosCorrection);
              }
              e.pos.x = ret.x + (labelOptions.x || 0);
              e.pos.y = ret.y + (optionsY || 0);
            }
          }
          function onTickAfterGetPosition(e) {
            if (this.axis.getPosition) {
              extend(e.pos, this.axis.getPosition(this.pos));
            }
          }
          function postTranslate(angle, radius) {
            var chart = this.chart, center = this.center;
            angle = this.startAngleRad + angle;
            return {
              x: chart.plotLeft + center[0] + Math.cos(angle) * radius,
              y: chart.plotTop + center[1] + Math.sin(angle) * radius
            };
          }
          function renderHidden() {
            this.isDirty = false;
          }
          function setAxisSize() {
            var axisProto = this.constructor.prototype;
            var center, start;
            axisProto.setAxisSize.call(this);
            if (this.isRadial) {
              this.pane.updateCenter(this);
              center = this.center = this.pane.center.slice();
              if (this.isCircular) {
                this.sector = this.endAngleRad - this.startAngleRad;
              } else {
                start = this.postTranslate(this.angleRad, center[3] / 2);
                center[0] = start.x - this.chart.plotLeft;
                center[1] = start.y - this.chart.plotTop;
              }
              this.len = this.width = this.height = (center[2] - center[3]) * pick(this.sector, 1) / 2;
            }
          }
          function setAxisTranslation() {
            var axisProto = this.constructor.prototype;
            axisProto.setAxisTranslation.call(this);
            if (this.center) {
              if (this.isCircular) {
                this.transA = (this.endAngleRad - this.startAngleRad) / (this.max - this.min || 1);
              } else {
                this.transA = (this.center[2] - this.center[3]) / 2 / (this.max - this.min || 1);
              }
              if (this.isXAxis) {
                this.minPixelPadding = this.transA * this.minPointOffset;
              } else {
                this.minPixelPadding = 0;
              }
            }
          }
          function setOptions(userOptions) {
            var options = this.options = merge(
              this.constructor.defaultOptions,
              this.defaultPolarOptions,
              defaultOptions[this.coll],
              // #16112
              userOptions
            );
            if (!options.plotBands) {
              options.plotBands = [];
            }
            fireEvent(this, "afterSetOptions");
          }
          function wrapTickGetMarkPath(proceed, x, y, tickLength, tickWidth, horiz, renderer) {
            var axis = this.axis;
            var endPoint, ret;
            if (axis.isRadial) {
              endPoint = axis.getPosition(this.pos, axis.center[2] / 2 + tickLength);
              ret = [
                "M",
                x,
                y,
                "L",
                endPoint.x,
                endPoint.y
              ];
            } else {
              ret = proceed.call(this, x, y, tickLength, tickWidth, horiz, renderer);
            }
            return ret;
          }
        })(RadialAxis || (RadialAxis = {}));
        return RadialAxis;
      });
      _registerModule(_modules, "Series/PolarComposition.js", [_modules["Core/Animation/AnimationUtilities.js"], _modules["Core/Globals.js"], _modules["Extensions/Pane.js"], _modules["Core/Axis/RadialAxis.js"], _modules["Core/Utilities.js"]], function(A, H, Pane, RadialAxis, U) {
        var __spreadArray = this && this.__spreadArray || function(to, from, pack) {
          if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
            if (ar || !(i in from)) {
              if (!ar) ar = Array.prototype.slice.call(
                from,
                0,
                i
              );
              ar[i] = from[i];
            }
          }
          return to.concat(ar || Array.prototype.slice.call(from));
        };
        var animObject = A.animObject;
        var addEvent = U.addEvent, defined = U.defined, find = U.find, isNumber = U.isNumber, pick = U.pick, splat = U.splat, uniqueKey = U.uniqueKey, wrap = U.wrap;
        var composedClasses = [];
        function clipCircle(renderer, x, y, r, innerR) {
          var id = uniqueKey(), clipPath = renderer.createElement("clipPath").attr({
            id
          }).add(renderer.defs), wrapper = innerR ? renderer.arc(
            x,
            y,
            r,
            innerR,
            0,
            2 * Math.PI
          ).add(clipPath) : renderer.circle(
            x,
            y,
            r
          ).add(clipPath);
          wrapper.id = id;
          wrapper.clipPath = clipPath;
          return wrapper;
        }
        function findAlignments(angle, options) {
          var align, verticalAlign;
          if (options.align === null) {
            if (angle > 20 && angle < 160) {
              align = "left";
            } else if (angle > 200 && angle < 340) {
              align = "right";
            } else {
              align = "center";
            }
            options.align = align;
          }
          if (options.verticalAlign === null) {
            if (angle < 45 || angle > 315) {
              verticalAlign = "bottom";
            } else if (angle > 135 && angle < 225) {
              verticalAlign = "top";
            } else {
              verticalAlign = "middle";
            }
            options.verticalAlign = verticalAlign;
          }
          return options;
        }
        function getConnectors(segment, index, calculateNeighbours, connectEnds) {
          var smoothing = 1.5, denom = smoothing + 1, addedNumber = connectEnds ? 1 : 0;
          var i, leftContX, leftContY, rightContX, rightContY, jointAngle;
          if (index >= 0 && index <= segment.length - 1) {
            i = index;
          } else if (index < 0) {
            i = segment.length - 1 + index;
          } else {
            i = 0;
          }
          var prevPointInd = i - 1 < 0 ? segment.length - (1 + addedNumber) : i - 1, nextPointInd = i + 1 > segment.length - 1 ? addedNumber : i + 1, previousPoint = segment[prevPointInd], nextPoint = segment[nextPointInd], previousX = previousPoint.plotX, previousY = previousPoint.plotY, nextX = nextPoint.plotX, nextY = nextPoint.plotY, plotX = segment[i].plotX, plotY = segment[i].plotY;
          leftContX = (smoothing * plotX + previousX) / denom;
          leftContY = (smoothing * plotY + previousY) / denom;
          rightContX = (smoothing * plotX + nextX) / denom;
          rightContY = (smoothing * plotY + nextY) / denom;
          var dLControlPoint = Math.sqrt(Math.pow(leftContX - plotX, 2) + Math.pow(leftContY - plotY, 2)), dRControlPoint = Math.sqrt(Math.pow(rightContX - plotX, 2) + Math.pow(rightContY - plotY, 2)), leftContAngle = Math.atan2(
            leftContY - plotY,
            leftContX - plotX
          ), rightContAngle = Math.atan2(
            rightContY - plotY,
            rightContX - plotX
          );
          jointAngle = Math.PI / 2 + (leftContAngle + rightContAngle) / 2;
          if (Math.abs(leftContAngle - jointAngle) > Math.PI / 2) {
            jointAngle -= Math.PI;
          }
          leftContX = plotX + Math.cos(jointAngle) * dLControlPoint;
          leftContY = plotY + Math.sin(jointAngle) * dLControlPoint;
          rightContX = plotX + Math.cos(Math.PI + jointAngle) * dRControlPoint;
          rightContY = plotY + Math.sin(Math.PI + jointAngle) * dRControlPoint;
          var ret = {
            rightContX,
            rightContY,
            leftContX,
            leftContY,
            plotX,
            plotY
          };
          if (calculateNeighbours) {
            ret.prevPointCont = getConnectors(segment, prevPointInd, false, connectEnds);
          }
          return ret;
        }
        function onChartAfterDrawChartBox() {
          (this.pane || []).forEach(function(pane) {
            pane.render();
          });
        }
        function onChartAfterInit(event) {
          var xAxis = event.args[0].xAxis, yAxis = event.args[0].yAxis, chart = event.args[0].chart;
          if (xAxis && yAxis) {
            if (yAxis.gridLineInterpolation === "polygon") {
              xAxis.startOnTick = true;
              xAxis.endOnTick = true;
            } else if (xAxis.gridLineInterpolation === "polygon" && chart.inverted) {
              yAxis.startOnTick = true;
              yAxis.endOnTick = true;
            }
          }
        }
        function onChartGetAxes() {
          var _this = this;
          if (!this.pane) {
            this.pane = [];
          }
          this.options.pane = splat(this.options.pane);
          this.options.pane.forEach(function(paneOptions) {
            new Pane(
              // eslint-disable-line no-new
              paneOptions,
              _this
            );
          }, this);
        }
        function onPointerGetSelectionBox(event) {
          var marker = event.args.marker, xAxis = this.chart.xAxis[0], yAxis = this.chart.yAxis[0], inverted = this.chart.inverted, radialAxis = inverted ? yAxis : xAxis, linearAxis = inverted ? xAxis : yAxis;
          if (this.chart.polar) {
            event.preventDefault();
            var start = (marker.attr ? marker.attr("start") : marker.start) - radialAxis.startAngleRad;
            var r = marker.attr ? marker.attr("r") : marker.r;
            var end = (marker.attr ? marker.attr("end") : marker.end) - radialAxis.startAngleRad;
            var innerR = marker.attr ? marker.attr("innerR") : marker.innerR;
            event.result.x = start + radialAxis.pos;
            event.result.width = end - start;
            event.result.y = linearAxis.len + linearAxis.pos - innerR;
            event.result.height = innerR - r;
          }
        }
        function onPointerGetSelectionMarkerAttrs(event) {
          var chart = this.chart;
          if (chart.polar && chart.hoverPane && chart.hoverPane.axis) {
            event.preventDefault();
            var center = chart.hoverPane.center, mouseDownX = this.mouseDownX || 0, mouseDownY = this.mouseDownY || 0, chartY = event.args.chartY, chartX = event.args.chartX, fullCircle = Math.PI * 2, startAngleRad = chart.hoverPane.axis.startAngleRad, endAngleRad = chart.hoverPane.axis.endAngleRad, linearAxis = chart.inverted ? chart.xAxis[0] : chart.yAxis[0], attrs = {};
            var shapeType = "arc";
            attrs.x = center[0] + chart.plotLeft;
            attrs.y = center[1] + chart.plotTop;
            if (this.zoomHor) {
              var paneRadRange = startAngleRad > 0 ? endAngleRad - startAngleRad : Math.abs(startAngleRad) + Math.abs(endAngleRad);
              var startAngle = Math.atan2(
                mouseDownY - chart.plotTop - center[1],
                mouseDownX - chart.plotLeft - center[0]
              ) - startAngleRad, endAngle = Math.atan2(
                chartY - chart.plotTop - center[1],
                chartX - chart.plotLeft - center[0]
              ) - startAngleRad;
              attrs.r = center[2] / 2;
              attrs.innerR = center[3] / 2;
              if (startAngle <= 0) {
                startAngle += fullCircle;
              }
              if (endAngle <= 0) {
                endAngle += fullCircle;
              }
              if (endAngle < startAngle) {
                endAngle = [startAngle, startAngle = endAngle][0];
              }
              if (paneRadRange < fullCircle) {
                var swapAngle = endAngleRad + (fullCircle - paneRadRange) / 2;
                if (startAngleRad + endAngle > swapAngle) {
                  endAngle = startAngle;
                  startAngle = startAngleRad <= 0 ? startAngleRad : 0;
                }
              }
              var start = attrs.start = Math.max(
                startAngle + startAngleRad,
                startAngleRad
              ), end = attrs.end = Math.min(
                endAngle + startAngleRad,
                endAngleRad
              );
              if (linearAxis.options.gridLineInterpolation === "polygon") {
                var radialAxis = chart.hoverPane.axis, tickInterval = radialAxis.tickInterval, min = start - radialAxis.startAngleRad + radialAxis.pos, max = end - start;
                var path = linearAxis.getPlotLinePath({
                  value: linearAxis.max
                }), pathStart = radialAxis.toValue(min), pathEnd = radialAxis.toValue(min + max);
                if (pathStart < radialAxis.getExtremes().min) {
                  var _a = radialAxis.getExtremes(), min_1 = _a.min, max_1 = _a.max;
                  pathStart = max_1 - (min_1 - pathStart);
                }
                if (pathEnd < radialAxis.getExtremes().min) {
                  var _b = radialAxis.getExtremes(), min_2 = _b.min, max_2 = _b.max;
                  pathEnd = max_2 - (min_2 - pathEnd);
                }
                if (pathEnd < pathStart) {
                  pathEnd = [pathStart, pathStart = pathEnd][0];
                }
                path = trimPath(path, pathStart, pathEnd, radialAxis);
                path.push([
                  "L",
                  center[0] + chart.plotLeft,
                  chart.plotTop + center[1]
                ]);
                attrs.d = path;
                shapeType = "path";
              }
            }
            if (this.zoomVert) {
              var linearAxis_1 = chart.inverted ? chart.xAxis[0] : chart.yAxis[0];
              var innerR = Math.sqrt(Math.pow(mouseDownX - chart.plotLeft - center[0], 2) + Math.pow(mouseDownY - chart.plotTop - center[1], 2)), r = Math.sqrt(Math.pow(chartX - chart.plotLeft - center[0], 2) + Math.pow(chartY - chart.plotTop - center[1], 2));
              if (r < innerR) {
                innerR = [r, r = innerR][0];
              }
              if (r > center[2] / 2) {
                r = center[2] / 2;
              }
              if (innerR < center[3] / 2) {
                innerR = center[3] / 2;
              }
              if (!this.zoomHor) {
                attrs.start = startAngleRad;
                attrs.end = endAngleRad;
              }
              attrs.r = r;
              attrs.innerR = innerR;
              if (linearAxis_1.options.gridLineInterpolation === "polygon") {
                var end = linearAxis_1.toValue(linearAxis_1.len + linearAxis_1.pos - innerR), start = linearAxis_1.toValue(linearAxis_1.len + linearAxis_1.pos - r), path = linearAxis_1.getPlotLinePath({
                  value: start
                }).concat(linearAxis_1.getPlotLinePath({
                  value: end,
                  reverse: true
                }));
                attrs.d = path;
                shapeType = "path";
              }
            }
            if (this.zoomHor && this.zoomVert && linearAxis.options.gridLineInterpolation === "polygon") {
              var radialAxis = chart.hoverPane.axis, start = attrs.start || 0, end = attrs.end || 0, min = start - radialAxis.startAngleRad + radialAxis.pos, max = end - start, pathStart = radialAxis.toValue(min), pathEnd = radialAxis.toValue(min + max);
              if (attrs.d instanceof Array) {
                var innerPath = attrs.d.slice(
                  0,
                  attrs.d.length / 2
                ), outerPath = attrs.d.slice(
                  attrs.d.length / 2,
                  attrs.d.length
                );
                outerPath = __spreadArray([], outerPath, true).reverse();
                var radialAxis_1 = chart.hoverPane.axis;
                innerPath = trimPath(innerPath, pathStart, pathEnd, radialAxis_1);
                outerPath = trimPath(outerPath, pathStart, pathEnd, radialAxis_1);
                if (outerPath) {
                  outerPath[0][0] = "L";
                }
                outerPath = __spreadArray([], outerPath, true).reverse();
                attrs.d = innerPath.concat(outerPath);
                shapeType = "path";
              }
            }
            event.attrs = attrs;
            event.shapeType = shapeType;
          }
        }
        function onSeriesAfterInit() {
          var chart = this.chart;
          if (chart.polar) {
            this.polar = new PolarAdditions(this);
            if (chart.inverted) {
              this.isRadialSeries = true;
              if (this.is("column")) {
                this.isRadialBar = true;
              }
            }
          }
        }
        function onSeriesAfterTranslate() {
          if (this.chart.polar && this.xAxis) {
            var series = this, chart_1 = series.chart;
            series.kdByAngle = chart_1.tooltip && chart_1.tooltip.shared;
            if (series.kdByAngle) {
              series.searchPoint = searchPointByAngle;
            } else {
              series.options.findNearestPointBy = "xy";
            }
            var points = series.points;
            var i = points.length;
            while (i--) {
              if (!series.preventPostTranslate) {
                series.polar.toXY(points[i]);
              }
              if (!chart_1.hasParallelCoordinates && !series.yAxis.reversed) {
                if (pick(points[i].y, Number.MIN_VALUE) < series.yAxis.min || points[i].x < series.xAxis.min || points[i].x > series.xAxis.max) {
                  points[i].isNull = true;
                  points[i].plotY = NaN;
                } else {
                  points[i].isNull = points[i].isValid && !points[i].isValid();
                }
              }
            }
            if (!this.hasClipCircleSetter) {
              this.hasClipCircleSetter = !!series.eventsToUnbind.push(addEvent(series, "afterRender", function() {
                var circ;
                if (chart_1.polar) {
                  circ = this.yAxis.pane.center;
                  if (!this.clipCircle) {
                    this.clipCircle = clipCircle(chart_1.renderer, circ[0], circ[1], circ[2] / 2, circ[3] / 2);
                  } else {
                    this.clipCircle.animate({
                      x: circ[0],
                      y: circ[1],
                      r: circ[2] / 2,
                      innerR: circ[3] / 2
                    });
                  }
                  this.group.clip(this.clipCircle);
                  this.setClip = H.noop;
                }
              }));
            }
          }
        }
        function searchPointByAngle(e) {
          var series = this, chart = series.chart, xAxis = series.xAxis, center = xAxis.pane && xAxis.pane.center, plotX = e.chartX - (center && center[0] || 0) - chart.plotLeft, plotY = e.chartY - (center && center[1] || 0) - chart.plotTop;
          return series.searchKDTree({
            clientX: 180 + Math.atan2(plotX, plotY) * (-180 / Math.PI)
          });
        }
        function trimPath(path, start, end, radialAxis) {
          var tickInterval = radialAxis.tickInterval, ticks = radialAxis.tickPositions;
          var lastTick = find(
            ticks,
            function(tick) {
              return tick >= end;
            }
          ), firstTick = find(
            __spreadArray(
              [],
              ticks,
              true
            ).reverse(),
            function(tick) {
              return tick <= start;
            }
          );
          if (!defined(lastTick)) {
            lastTick = ticks[ticks.length - 1];
          }
          if (!defined(firstTick)) {
            firstTick = ticks[0];
            lastTick += tickInterval;
            path[0][0] = "L";
            path.unshift(path[path.length - 3]);
          }
          path = path.slice(ticks.indexOf(firstTick), ticks.indexOf(lastTick) + 1);
          path[0][0] = "M";
          return path;
        }
        function wrapChartGet(proceed, id) {
          return find(this.pane || [], function(pane) {
            return pane.options.id === id;
          }) || proceed.call(this, id);
        }
        function wrapColumnSeriesAlignDataLabel(proceed, point, dataLabel, options, alignTo, isNew) {
          var chart = this.chart, inside = pick(options.inside, !!this.options.stacking);
          var angle, shapeArgs, labelPos;
          if (chart.polar) {
            angle = point.rectPlotX / Math.PI * 180;
            if (!chart.inverted) {
              options = findAlignments(angle, options);
            } else {
              this.forceDL = chart.isInsidePlot(point.plotX, point.plotY);
              if (inside && point.shapeArgs) {
                shapeArgs = point.shapeArgs;
                labelPos = this.yAxis.postTranslate(
                  // angle
                  ((shapeArgs.start || 0) + (shapeArgs.end || 0)) / 2 - this.xAxis.startAngleRad,
                  // radius
                  point.barX + point.pointWidth / 2
                );
                alignTo = {
                  x: labelPos.x - chart.plotLeft,
                  y: labelPos.y - chart.plotTop
                };
              } else if (point.tooltipPos) {
                alignTo = {
                  x: point.tooltipPos[0],
                  y: point.tooltipPos[1]
                };
              }
              options.align = pick(options.align, "center");
              options.verticalAlign = pick(options.verticalAlign, "middle");
            }
            Object.getPrototypeOf(Object.getPrototypeOf(this)).alignDataLabel.call(this, point, dataLabel, options, alignTo, isNew);
            if (this.isRadialBar && point.shapeArgs && point.shapeArgs.start === point.shapeArgs.end) {
              dataLabel.hide();
            } else {
              dataLabel.show();
            }
          } else {
            proceed.call(this, point, dataLabel, options, alignTo, isNew);
          }
        }
        function wrapColumnSeriesTranslate(proceed) {
          var series = this, options = series.options, stacking = options.stacking, chart = series.chart, xAxis = series.xAxis, yAxis = series.yAxis, reversed = yAxis.reversed, center = yAxis.center, startAngleRad = xAxis.startAngleRad, endAngleRad = xAxis.endAngleRad, visibleRange = endAngleRad - startAngleRad;
          var threshold = options.threshold, thresholdAngleRad = 0, points, point, i, yMin, yMax, start = 0, end = 0, tooltipPos, pointX, pointY, stackValues, stack, barX, innerR, r;
          series.preventPostTranslate = true;
          proceed.call(series);
          if (xAxis.isRadial) {
            points = series.points;
            i = points.length;
            yMin = yAxis.translate(yAxis.min);
            yMax = yAxis.translate(yAxis.max);
            threshold = options.threshold || 0;
            if (chart.inverted) {
              if (isNumber(threshold)) {
                thresholdAngleRad = yAxis.translate(threshold);
                if (defined(thresholdAngleRad)) {
                  if (thresholdAngleRad < 0) {
                    thresholdAngleRad = 0;
                  } else if (thresholdAngleRad > visibleRange) {
                    thresholdAngleRad = visibleRange;
                  }
                  series.translatedThreshold = thresholdAngleRad + startAngleRad;
                }
              }
            }
            while (i--) {
              point = points[i];
              barX = point.barX;
              pointX = point.x;
              pointY = point.y;
              point.shapeType = "arc";
              if (chart.inverted) {
                point.plotY = yAxis.translate(pointY);
                if (stacking && yAxis.stacking) {
                  stack = yAxis.stacking.stacks[(pointY < 0 ? "-" : "") + series.stackKey];
                  if (series.visible && stack && stack[pointX]) {
                    if (!point.isNull) {
                      stackValues = stack[pointX].points[series.getStackIndicator(void 0, pointX, series.index).key];
                      start = yAxis.translate(stackValues[0]);
                      end = yAxis.translate(stackValues[1]);
                      if (defined(start)) {
                        start = U.clamp(start, 0, visibleRange);
                      }
                    }
                  }
                } else {
                  start = thresholdAngleRad;
                  end = point.plotY;
                }
                if (start > end) {
                  end = [start, start = end][0];
                }
                if (!reversed) {
                  if (start < yMin) {
                    start = yMin;
                  } else if (end > yMax) {
                    end = yMax;
                  } else if (end < yMin || start > yMax) {
                    start = end = 0;
                  }
                } else {
                  if (end > yMin) {
                    end = yMin;
                  } else if (start < yMax) {
                    start = yMax;
                  } else if (start > yMin || end < yMax) {
                    start = end = visibleRange;
                  }
                }
                if (yAxis.min > yAxis.max) {
                  start = end = reversed ? visibleRange : 0;
                }
                start += startAngleRad;
                end += startAngleRad;
                if (center) {
                  point.barX = barX += center[3] / 2;
                }
                innerR = Math.max(barX, 0);
                r = Math.max(barX + point.pointWidth, 0);
                point.shapeArgs = {
                  x: center && center[0],
                  y: center && center[1],
                  r,
                  innerR,
                  start,
                  end
                };
                point.opacity = start === end ? 0 : void 0;
                point.plotY = (defined(series.translatedThreshold) && (start < series.translatedThreshold ? start : end)) - startAngleRad;
              } else {
                start = barX + startAngleRad;
                point.shapeArgs = series.polar.arc(point.yBottom, point.plotY, start, start + point.pointWidth);
              }
              series.polar.toXY(point);
              if (chart.inverted) {
                tooltipPos = yAxis.postTranslate(point.rectPlotY, barX + point.pointWidth / 2);
                point.tooltipPos = [
                  tooltipPos.x - chart.plotLeft,
                  tooltipPos.y - chart.plotTop
                ];
              } else {
                point.tooltipPos = [point.plotX, point.plotY];
              }
              if (center) {
                point.ttBelow = point.plotY > center[1];
              }
            }
          }
        }
        function wrapLineSeriesGetGraphPath(proceed, points) {
          var series = this;
          var firstValid, popLastPoint;
          if (this.chart.polar) {
            points = points || this.points;
            for (var i = 0; i < points.length; i++) {
              if (!points[i].isNull) {
                firstValid = i;
                break;
              }
            }
            if (this.options.connectEnds !== false && typeof firstValid !== "undefined") {
              this.connectEnds = true;
              points.splice(points.length, 0, points[firstValid]);
              popLastPoint = true;
            }
            points.forEach(function(point) {
              if (typeof point.polarPlotY === "undefined") {
                series.polar.toXY(point);
              }
            });
          }
          var ret = proceed.apply(
            this,
            [].slice.call(arguments, 1)
          );
          if (popLastPoint) {
            points.pop();
          }
          return ret;
        }
        function wrapPointerGetCoordinates(proceed, e) {
          var chart = this.chart;
          var ret = {
            xAxis: [],
            yAxis: []
          };
          if (chart.polar) {
            chart.axes.forEach(function(axis) {
              if (axis.coll === "colorAxis") {
                return;
              }
              var isXAxis = axis.isXAxis, center = axis.center, x = e.chartX - center[0] - chart.plotLeft, y = e.chartY - center[1] - chart.plotTop;
              ret[isXAxis ? "xAxis" : "yAxis"].push({
                axis,
                value: axis.translate(isXAxis ? Math.PI - Math.atan2(x, y) : (
                  // angle
                  // distance from center
                  Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2))
                ), true)
              });
            });
          } else {
            ret = proceed.call(this, e);
          }
          return ret;
        }
        function wrapPointerPinch(proceed, e) {
          if (this.chart.polar) {
            return;
          }
          proceed.call(this, e);
        }
        function wrapSeriesAnimate(proceed, init) {
          var series = this, chart = this.chart, group = this.group, markerGroup = this.markerGroup, center = this.xAxis && this.xAxis.center, plotLeft = chart.plotLeft, plotTop = chart.plotTop;
          var animation = this.options.animation, attribs, paneInnerR, graphic, shapeArgs, r, innerR;
          if (chart.polar) {
            if (series.isRadialBar) {
              if (!init) {
                series.startAngleRad = pick(series.translatedThreshold, series.xAxis.startAngleRad);
                H.seriesTypes.pie.prototype.animate.call(series, init);
              }
            } else {
              if (chart.renderer.isSVG) {
                animation = animObject(animation);
                if (series.is("column")) {
                  if (!init) {
                    paneInnerR = center[3] / 2;
                    series.points.forEach(function(point) {
                      graphic = point.graphic;
                      shapeArgs = point.shapeArgs;
                      r = shapeArgs && shapeArgs.r;
                      innerR = shapeArgs && shapeArgs.innerR;
                      if (graphic && shapeArgs) {
                        graphic.attr({
                          r: paneInnerR,
                          innerR: paneInnerR
                        });
                        graphic.animate({
                          r,
                          innerR
                        }, series.options.animation);
                      }
                    });
                  }
                } else {
                  if (init) {
                    attribs = {
                      translateX: center[0] + plotLeft,
                      translateY: center[1] + plotTop,
                      scaleX: 1e-3,
                      scaleY: 1e-3
                    };
                    group.attr(attribs);
                    if (markerGroup) {
                      markerGroup.attr(attribs);
                    }
                  } else {
                    attribs = {
                      translateX: plotLeft,
                      translateY: plotTop,
                      scaleX: 1,
                      scaleY: 1
                    };
                    group.animate(attribs, animation);
                    if (markerGroup) {
                      markerGroup.animate(attribs, animation);
                    }
                  }
                }
              }
            }
          } else {
            proceed.call(this, init);
          }
        }
        function wrapSplineSeriesGetPointSpline(proceed, segment, point, i) {
          var ret, connectors;
          if (this.chart.polar) {
            if (!i) {
              ret = ["M", point.plotX, point.plotY];
            } else {
              connectors = getConnectors(segment, i, true, this.connectEnds);
              var rightContX = connectors.prevPointCont && connectors.prevPointCont.rightContX;
              var rightContY = connectors.prevPointCont && connectors.prevPointCont.rightContY;
              ret = [
                "C",
                isNumber(rightContX) ? rightContX : connectors.plotX,
                isNumber(rightContY) ? rightContY : connectors.plotY,
                isNumber(connectors.leftContX) ? connectors.leftContX : connectors.plotX,
                isNumber(connectors.leftContY) ? connectors.leftContY : connectors.plotY,
                connectors.plotX,
                connectors.plotY
              ];
            }
          } else {
            ret = proceed.call(this, segment, point, i);
          }
          return ret;
        }
        var PolarAdditions = (
          /** @class */
          (function() {
            function PolarAdditions2(series) {
              this.series = series;
            }
            PolarAdditions2.compose = function(AxisClass, ChartClass, PointerClass, SeriesClass, TickClass, AreaSplineRangeSeriesClass, ColumnSeriesClass, LineSeriesClass, SplineSeriesClass) {
              RadialAxis.compose(AxisClass, TickClass);
              if (composedClasses.indexOf(ChartClass) === -1) {
                composedClasses.push(ChartClass);
                addEvent(ChartClass, "afterDrawChartBox", onChartAfterDrawChartBox);
                addEvent(ChartClass, "getAxes", onChartGetAxes);
                addEvent(ChartClass, "init", onChartAfterInit);
                var chartProto = ChartClass.prototype;
                wrap(chartProto, "get", wrapChartGet);
              }
              if (composedClasses.indexOf(PointerClass) === -1) {
                composedClasses.push(PointerClass);
                var pointerProto = PointerClass.prototype;
                wrap(pointerProto, "getCoordinates", wrapPointerGetCoordinates);
                wrap(pointerProto, "pinch", wrapPointerPinch);
                addEvent(PointerClass, "getSelectionMarkerAttrs", onPointerGetSelectionMarkerAttrs);
                addEvent(PointerClass, "getSelectionBox", onPointerGetSelectionBox);
              }
              if (composedClasses.indexOf(SeriesClass) === -1) {
                composedClasses.push(SeriesClass);
                addEvent(SeriesClass, "afterInit", onSeriesAfterInit);
                addEvent(
                  SeriesClass,
                  "afterTranslate",
                  onSeriesAfterTranslate,
                  { order: 2 }
                  // Run after translation of ||-coords
                );
                var seriesProto = SeriesClass.prototype;
                wrap(seriesProto, "animate", wrapSeriesAnimate);
              }
              if (ColumnSeriesClass && composedClasses.indexOf(ColumnSeriesClass) === -1) {
                composedClasses.push(ColumnSeriesClass);
                var columnProto = ColumnSeriesClass.prototype;
                wrap(columnProto, "alignDataLabel", wrapColumnSeriesAlignDataLabel);
                wrap(columnProto, "animate", wrapSeriesAnimate);
                wrap(columnProto, "translate", wrapColumnSeriesTranslate);
              }
              if (LineSeriesClass && composedClasses.indexOf(LineSeriesClass) === -1) {
                composedClasses.push(LineSeriesClass);
                var lineProto = LineSeriesClass.prototype;
                wrap(lineProto, "getGraphPath", wrapLineSeriesGetGraphPath);
              }
              if (SplineSeriesClass && composedClasses.indexOf(SplineSeriesClass) === -1) {
                composedClasses.push(SplineSeriesClass);
                var splineProto = SplineSeriesClass.prototype;
                wrap(splineProto, "getPointSpline", wrapSplineSeriesGetPointSpline);
                if (AreaSplineRangeSeriesClass && composedClasses.indexOf(AreaSplineRangeSeriesClass) === -1) {
                  composedClasses.push(AreaSplineRangeSeriesClass);
                  var areaSplineRangeProto = AreaSplineRangeSeriesClass.prototype;
                  areaSplineRangeProto.getPointSpline = splineProto.getPointSpline;
                }
              }
            };
            PolarAdditions2.prototype.arc = function(low, high, start, end) {
              var series = this.series, center = series.xAxis.center, len = series.yAxis.len, paneInnerR = center[3] / 2;
              var r = len - high + paneInnerR, innerR = len - pick(
                low,
                len
              ) + paneInnerR;
              if (series.yAxis.reversed) {
                if (r < 0) {
                  r = paneInnerR;
                }
                if (innerR < 0) {
                  innerR = paneInnerR;
                }
              }
              return {
                x: center[0],
                y: center[1],
                r,
                innerR,
                start,
                end
              };
            };
            PolarAdditions2.prototype.toXY = function(point) {
              var series = this.series, chart = series.chart, xAxis = series.xAxis, yAxis = series.yAxis, plotX = point.plotX, inverted = chart.inverted, pointY = point.y;
              var plotY = point.plotY, radius = inverted ? plotX : yAxis.len - plotY, clientX;
              if (inverted && series && !series.isRadialBar) {
                point.plotY = plotY = isNumber(pointY) ? yAxis.translate(pointY) : 0;
              }
              point.rectPlotX = plotX;
              point.rectPlotY = plotY;
              if (yAxis.center) {
                radius += yAxis.center[3] / 2;
              }
              if (isNumber(plotY)) {
                var xy = inverted ? yAxis.postTranslate(
                  plotY,
                  radius
                ) : xAxis.postTranslate(
                  plotX,
                  radius
                );
                point.plotX = point.polarPlotX = xy.x - chart.plotLeft;
                point.plotY = point.polarPlotY = xy.y - chart.plotTop;
              }
              if (series.kdByAngle) {
                clientX = (plotX / Math.PI * 180 + xAxis.pane.options.startAngle) % 360;
                if (clientX < 0) {
                  clientX += 360;
                }
                point.clientX = clientX;
              } else {
                point.clientX = point.plotX;
              }
            };
            return PolarAdditions2;
          })()
        );
        return PolarAdditions;
      });
      _registerModule(_modules, "masters/highcharts-more.src.js", [_modules["Core/Globals.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Series/Bubble/BubbleSeries.js"], _modules["Series/PackedBubble/PackedBubbleSeries.js"], _modules["Series/PolarComposition.js"]], function(Highcharts3, SeriesRegistry, BubbleSeries, PackedBubbleSeries, PolarAdditions) {
        var G = Highcharts3;
        BubbleSeries.compose(G.Axis, G.Chart, G.Legend, G.Series);
        PackedBubbleSeries.compose(G.Axis, G.Chart, G.Legend, G.Series);
        PolarAdditions.compose(G.Axis, G.Chart, G.Pointer, G.Series, G.Tick, SeriesRegistry.seriesTypes.areasplinerange, SeriesRegistry.seriesTypes.column, SeriesRegistry.seriesTypes.line, SeriesRegistry.seriesTypes.spline);
      });
    });
  }
});
export default require_highcharts_more_src();
/*! Bundled license information:

highcharts/highcharts-more.src.js:
  (**
   * @license Highcharts JS v10.3.3 (2023-01-20)
   *
   * (c) 2009-2021 Torstein Honsi
   *
   * License: www.highcharts.com/license
   *)
*/
//# sourceMappingURL=highcharts_highcharts-more__src.js.map
