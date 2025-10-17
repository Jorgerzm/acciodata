import {
  __commonJS
} from "./chunk-KBUIKKCC.js";

// node_modules/highcharts/modules/stock.src.js
var require_stock_src = __commonJS({
  "node_modules/highcharts/modules/stock.src.js"(exports, module) {
    (function(factory) {
      if (typeof module === "object" && module.exports) {
        factory["default"] = factory;
        module.exports = factory;
      } else if (typeof define === "function" && define.amd) {
        define("highcharts/modules/stock", ["highcharts"], function(Highcharts2) {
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
      _registerModule(_modules, "Core/Axis/BrokenAxis.js", [_modules["Core/Axis/Stacking/StackItem.js"], _modules["Core/Utilities.js"]], function(StackItem, U) {
        var addEvent = U.addEvent, find = U.find, fireEvent = U.fireEvent, isArray = U.isArray, isNumber = U.isNumber, pick = U.pick;
        var BrokenAxis;
        (function(BrokenAxis2) {
          var composedClasses = [];
          function compose(AxisClass, SeriesClass) {
            if (composedClasses.indexOf(AxisClass) === -1) {
              composedClasses.push(AxisClass);
              AxisClass.keepProps.push("brokenAxis");
              addEvent(AxisClass, "init", onAxisInit);
              addEvent(AxisClass, "afterInit", onAxisAfterInit);
              addEvent(AxisClass, "afterSetTickPositions", onAxisAfterSetTickPositions);
              addEvent(AxisClass, "afterSetOptions", onAxisAfterSetOptions);
            }
            if (composedClasses.indexOf(SeriesClass) === -1) {
              composedClasses.push(SeriesClass);
              var seriesProto = SeriesClass.prototype;
              seriesProto.drawBreaks = seriesDrawBreaks;
              seriesProto.gappedPath = seriesGappedPath;
              addEvent(SeriesClass, "afterGeneratePoints", onSeriesAfterGeneratePoints);
              addEvent(SeriesClass, "afterRender", onSeriesAfterRender);
            }
            return AxisClass;
          }
          BrokenAxis2.compose = compose;
          function onAxisAfterInit() {
            if (typeof this.brokenAxis !== "undefined") {
              this.brokenAxis.setBreaks(this.options.breaks, false);
            }
          }
          function onAxisAfterSetOptions() {
            var axis = this;
            if (axis.brokenAxis && axis.brokenAxis.hasBreaks) {
              axis.options.ordinal = false;
            }
          }
          function onAxisAfterSetTickPositions() {
            var axis = this, brokenAxis = axis.brokenAxis;
            if (brokenAxis && brokenAxis.hasBreaks) {
              var tickPositions = axis.tickPositions, info = axis.tickPositions.info, newPositions = [];
              for (var i = 0; i < tickPositions.length; i++) {
                if (!brokenAxis.isInAnyBreak(tickPositions[i])) {
                  newPositions.push(tickPositions[i]);
                }
              }
              axis.tickPositions = newPositions;
              axis.tickPositions.info = info;
            }
          }
          function onAxisInit() {
            var axis = this;
            if (!axis.brokenAxis) {
              axis.brokenAxis = new Additions(axis);
            }
          }
          function onSeriesAfterGeneratePoints() {
            var _a = this, isDirty = _a.isDirty, connectNulls = _a.options.connectNulls, points = _a.points, xAxis = _a.xAxis, yAxis = _a.yAxis;
            if (isDirty) {
              var i = points.length;
              while (i--) {
                var point = points[i];
                var nullGap = point.y === null && connectNulls === false;
                var isPointInBreak = !nullGap && (xAxis && xAxis.brokenAxis && xAxis.brokenAxis.isInAnyBreak(
                  point.x,
                  true
                ) || yAxis && yAxis.brokenAxis && yAxis.brokenAxis.isInAnyBreak(
                  point.y,
                  true
                ));
                point.visible = isPointInBreak ? false : point.options.visible !== false;
              }
            }
          }
          function onSeriesAfterRender() {
            this.drawBreaks(this.xAxis, ["x"]);
            this.drawBreaks(this.yAxis, pick(this.pointArrayMap, ["y"]));
          }
          function seriesDrawBreaks(axis, keys) {
            var series = this, points = series.points;
            var breaks, threshold, eventName, y;
            if (axis && // #5950
            axis.brokenAxis && axis.brokenAxis.hasBreaks) {
              var brokenAxis_1 = axis.brokenAxis;
              keys.forEach(function(key) {
                breaks = brokenAxis_1 && brokenAxis_1.breakArray || [];
                threshold = axis.isXAxis ? axis.min : pick(series.options.threshold, axis.min);
                points.forEach(function(point) {
                  y = pick(point["stack" + key.toUpperCase()], point[key]);
                  breaks.forEach(function(brk) {
                    if (isNumber(threshold) && isNumber(y)) {
                      eventName = false;
                      if (threshold < brk.from && y > brk.to || threshold > brk.from && y < brk.from) {
                        eventName = "pointBreak";
                      } else if (threshold < brk.from && y > brk.from && y < brk.to || threshold > brk.from && y > brk.to && y < brk.from) {
                        eventName = "pointInBreak";
                      }
                      if (eventName) {
                        fireEvent(axis, eventName, { point, brk });
                      }
                    }
                  });
                });
              });
            }
          }
          function seriesGappedPath() {
            var currentDataGrouping = this.currentDataGrouping, groupingSize = currentDataGrouping && currentDataGrouping.gapSize, points = this.points.slice(), yAxis = this.yAxis;
            var gapSize = this.options.gapSize, i = points.length - 1, stack;
            if (gapSize && i > 0) {
              if (this.options.gapUnit !== "value") {
                gapSize *= this.basePointRange;
              }
              if (groupingSize && groupingSize > gapSize && // Except when DG is forced (e.g. from other series)
              // and has lower granularity than actual points (#11351)
              groupingSize >= this.basePointRange) {
                gapSize = groupingSize;
              }
              var current = void 0, next = void 0;
              while (i--) {
                if (!(next && next.visible !== false)) {
                  next = points[i + 1];
                }
                current = points[i];
                if (next.visible === false || current.visible === false) {
                  continue;
                }
                if (next.x - current.x > gapSize) {
                  var xRange = (current.x + next.x) / 2;
                  points.splice(
                    // insert after this one
                    i + 1,
                    0,
                    {
                      isNull: true,
                      x: xRange
                    }
                  );
                  if (yAxis.stacking && this.options.stacking) {
                    stack = yAxis.stacking.stacks[this.stackKey][xRange] = new StackItem(yAxis, yAxis.options.stackLabels, false, xRange, this.stack);
                    stack.total = 0;
                  }
                }
                next = current;
              }
            }
            return this.getGraphPath(points);
          }
          var Additions = (
            /** @class */
            (function() {
              function Additions2(axis) {
                this.hasBreaks = false;
                this.axis = axis;
              }
              Additions2.isInBreak = function(brk, val) {
                var repeat = brk.repeat || Infinity, from = brk.from, length = brk.to - brk.from, test = val >= from ? (val - from) % repeat : repeat - (from - val) % repeat;
                var ret;
                if (!brk.inclusive) {
                  ret = test < length && test !== 0;
                } else {
                  ret = test <= length;
                }
                return ret;
              };
              Additions2.lin2Val = function(val) {
                var axis = this;
                var brokenAxis = axis.brokenAxis;
                var breakArray = brokenAxis && brokenAxis.breakArray;
                if (!breakArray || !isNumber(val)) {
                  return val;
                }
                var nval = val, brk, i;
                for (i = 0; i < breakArray.length; i++) {
                  brk = breakArray[i];
                  if (brk.from >= nval) {
                    break;
                  } else if (brk.to < nval) {
                    nval += brk.len;
                  } else if (Additions2.isInBreak(brk, nval)) {
                    nval += brk.len;
                  }
                }
                return nval;
              };
              Additions2.val2Lin = function(val) {
                var axis = this;
                var brokenAxis = axis.brokenAxis;
                var breakArray = brokenAxis && brokenAxis.breakArray;
                if (!breakArray || !isNumber(val)) {
                  return val;
                }
                var nval = val, brk, i;
                for (i = 0; i < breakArray.length; i++) {
                  brk = breakArray[i];
                  if (brk.to <= val) {
                    nval -= brk.len;
                  } else if (brk.from >= val) {
                    break;
                  } else if (Additions2.isInBreak(brk, val)) {
                    nval -= val - brk.from;
                    break;
                  }
                }
                return nval;
              };
              Additions2.prototype.findBreakAt = function(x, breaks) {
                return find(breaks, function(b) {
                  return b.from < x && x < b.to;
                });
              };
              Additions2.prototype.isInAnyBreak = function(val, testKeep) {
                var brokenAxis = this, axis = brokenAxis.axis, breaks = axis.options.breaks || [];
                var i = breaks.length, inbrk, keep, ret;
                if (i && isNumber(val)) {
                  while (i--) {
                    if (Additions2.isInBreak(breaks[i], val)) {
                      inbrk = true;
                      if (!keep) {
                        keep = pick(breaks[i].showPoints, !axis.isXAxis);
                      }
                    }
                  }
                  if (inbrk && testKeep) {
                    ret = inbrk && !keep;
                  } else {
                    ret = inbrk;
                  }
                }
                return ret;
              };
              Additions2.prototype.setBreaks = function(breaks, redraw) {
                var brokenAxis = this;
                var axis = brokenAxis.axis;
                var hasBreaks = isArray(breaks) && !!breaks.length;
                axis.isDirty = brokenAxis.hasBreaks !== hasBreaks;
                brokenAxis.hasBreaks = hasBreaks;
                axis.options.breaks = axis.userOptions.breaks = breaks;
                axis.forceRedraw = true;
                axis.series.forEach(function(series) {
                  series.isDirty = true;
                });
                if (!hasBreaks && axis.val2lin === Additions2.val2Lin) {
                  delete axis.val2lin;
                  delete axis.lin2val;
                }
                if (hasBreaks) {
                  axis.userOptions.ordinal = false;
                  axis.lin2val = Additions2.lin2Val;
                  axis.val2lin = Additions2.val2Lin;
                  axis.setExtremes = function(newMin, newMax, redraw2, animation, eventArguments) {
                    if (brokenAxis.hasBreaks) {
                      var breaks_1 = this.options.breaks || [];
                      var axisBreak = void 0;
                      while (axisBreak = brokenAxis.findBreakAt(newMin, breaks_1)) {
                        newMin = axisBreak.to;
                      }
                      while (axisBreak = brokenAxis.findBreakAt(newMax, breaks_1)) {
                        newMax = axisBreak.from;
                      }
                      if (newMax < newMin) {
                        newMax = newMin;
                      }
                    }
                    axis.constructor.prototype.setExtremes.call(this, newMin, newMax, redraw2, animation, eventArguments);
                  };
                  axis.setAxisTranslation = function() {
                    axis.constructor.prototype.setAxisTranslation.call(this);
                    brokenAxis.unitLength = void 0;
                    if (brokenAxis.hasBreaks) {
                      var breaks_2 = axis.options.breaks || [], breakArrayT_1 = [], breakArray_1 = [], pointRangePadding = pick(axis.pointRangePadding, 0);
                      var length_1 = 0, inBrk_1, repeat_1, min_1 = axis.userMin || axis.min, max_1 = axis.userMax || axis.max, start_1, i_1;
                      breaks_2.forEach(function(brk) {
                        repeat_1 = brk.repeat || Infinity;
                        if (isNumber(min_1) && isNumber(max_1)) {
                          if (Additions2.isInBreak(brk, min_1)) {
                            min_1 += brk.to % repeat_1 - min_1 % repeat_1;
                          }
                          if (Additions2.isInBreak(brk, max_1)) {
                            max_1 -= max_1 % repeat_1 - brk.from % repeat_1;
                          }
                        }
                      });
                      breaks_2.forEach(function(brk) {
                        start_1 = brk.from;
                        repeat_1 = brk.repeat || Infinity;
                        if (isNumber(min_1) && isNumber(max_1)) {
                          while (start_1 - repeat_1 > min_1) {
                            start_1 -= repeat_1;
                          }
                          while (start_1 < min_1) {
                            start_1 += repeat_1;
                          }
                          for (i_1 = start_1; i_1 < max_1; i_1 += repeat_1) {
                            breakArrayT_1.push({
                              value: i_1,
                              move: "in"
                            });
                            breakArrayT_1.push({
                              value: i_1 + brk.to - brk.from,
                              move: "out",
                              size: brk.breakSize
                            });
                          }
                        }
                      });
                      breakArrayT_1.sort(function(a, b) {
                        return a.value === b.value ? (a.move === "in" ? 0 : 1) - (b.move === "in" ? 0 : 1) : a.value - b.value;
                      });
                      inBrk_1 = 0;
                      start_1 = min_1;
                      breakArrayT_1.forEach(function(brk) {
                        inBrk_1 += brk.move === "in" ? 1 : -1;
                        if (inBrk_1 === 1 && brk.move === "in") {
                          start_1 = brk.value;
                        }
                        if (inBrk_1 === 0 && isNumber(start_1)) {
                          breakArray_1.push({
                            from: start_1,
                            to: brk.value,
                            len: brk.value - start_1 - (brk.size || 0)
                          });
                          length_1 += brk.value - start_1 - (brk.size || 0);
                        }
                      });
                      brokenAxis.breakArray = breakArray_1;
                      if (isNumber(min_1) && isNumber(max_1) && isNumber(axis.min)) {
                        brokenAxis.unitLength = max_1 - min_1 - length_1 + pointRangePadding;
                        fireEvent(axis, "afterBreaks");
                        if (axis.staticScale) {
                          axis.transA = axis.staticScale;
                        } else if (brokenAxis.unitLength) {
                          axis.transA *= (max_1 - axis.min + pointRangePadding) / brokenAxis.unitLength;
                        }
                        if (pointRangePadding) {
                          axis.minPixelPadding = axis.transA * (axis.minPointOffset || 0);
                        }
                        axis.min = min_1;
                        axis.max = max_1;
                      }
                    }
                  };
                }
                if (pick(redraw, true)) {
                  axis.chart.redraw();
                }
              };
              return Additions2;
            })()
          );
          BrokenAxis2.Additions = Additions;
        })(BrokenAxis || (BrokenAxis = {}));
        return BrokenAxis;
      });
      _registerModule(_modules, "masters/modules/broken-axis.src.js", [_modules["Core/Globals.js"], _modules["Core/Axis/BrokenAxis.js"]], function(Highcharts3, BrokenAxis) {
        var G = Highcharts3;
        BrokenAxis.compose(G.Axis, G.Series);
      });
      _registerModule(_modules, "Extensions/DataGrouping/ApproximationRegistry.js", [], function() {
        var ApproximationRegistry = {
          // approximations added programmatically
        };
        return ApproximationRegistry;
      });
      _registerModule(_modules, "Extensions/DataGrouping/ApproximationDefaults.js", [_modules["Extensions/DataGrouping/ApproximationRegistry.js"], _modules["Core/Utilities.js"]], function(ApproximationRegistry, U) {
        var arrayMax = U.arrayMax, arrayMin = U.arrayMin, correctFloat = U.correctFloat, extend = U.extend, isNumber = U.isNumber;
        function average(arr) {
          var len = arr.length;
          var ret = sum(arr);
          if (isNumber(ret) && len) {
            ret = correctFloat(ret / len);
          }
          return ret;
        }
        function averages() {
          var ret = [];
          [].forEach.call(arguments, function(arr) {
            ret.push(average(arr));
          });
          return typeof ret[0] === "undefined" ? void 0 : ret;
        }
        function close(arr) {
          return arr.length ? arr[arr.length - 1] : arr.hasNulls ? null : void 0;
        }
        function high(arr) {
          return arr.length ? arrayMax(arr) : arr.hasNulls ? null : void 0;
        }
        function hlc(high2, low2, close2) {
          high2 = ApproximationRegistry.high(high2);
          low2 = ApproximationRegistry.low(low2);
          close2 = ApproximationRegistry.close(close2);
          if (isNumber(high2) || isNumber(low2) || isNumber(close2)) {
            return [high2, low2, close2];
          }
        }
        function low(arr) {
          return arr.length ? arrayMin(arr) : arr.hasNulls ? null : void 0;
        }
        function ohlc(open2, high2, low2, close2) {
          open2 = ApproximationRegistry.open(open2);
          high2 = ApproximationRegistry.high(high2);
          low2 = ApproximationRegistry.low(low2);
          close2 = ApproximationRegistry.close(close2);
          if (isNumber(open2) || isNumber(high2) || isNumber(low2) || isNumber(close2)) {
            return [open2, high2, low2, close2];
          }
        }
        function open(arr) {
          return arr.length ? arr[0] : arr.hasNulls ? null : void 0;
        }
        function range(low2, high2) {
          low2 = ApproximationRegistry.low(low2);
          high2 = ApproximationRegistry.high(high2);
          if (isNumber(low2) || isNumber(high2)) {
            return [low2, high2];
          }
          if (low2 === null && high2 === null) {
            return null;
          }
        }
        function sum(arr) {
          var len = arr.length, ret;
          if (!len && arr.hasNulls) {
            ret = null;
          } else if (len) {
            ret = 0;
            while (len--) {
              ret += arr[len];
            }
          }
          return ret;
        }
        var ApproximationDefaults = {
          average,
          averages,
          close,
          high,
          hlc,
          low,
          ohlc,
          open,
          range,
          sum
        };
        extend(ApproximationRegistry, ApproximationDefaults);
        return ApproximationDefaults;
      });
      _registerModule(_modules, "Extensions/DataGrouping/DataGroupingDefaults.js", [], function() {
        var common = {
          // enabled: null, // (true for stock charts, false for basic),
          // forced: undefined,
          groupPixelWidth: 2,
          // the first one is the point or start value, the second is the start
          // value if we're dealing with range, the third one is the end value if
          // dealing with a range
          dateTimeLabelFormats: {
            millisecond: [
              "%A, %b %e, %H:%M:%S.%L",
              "%A, %b %e, %H:%M:%S.%L",
              "-%H:%M:%S.%L"
            ],
            second: [
              "%A, %b %e, %H:%M:%S",
              "%A, %b %e, %H:%M:%S",
              "-%H:%M:%S"
            ],
            minute: [
              "%A, %b %e, %H:%M",
              "%A, %b %e, %H:%M",
              "-%H:%M"
            ],
            hour: [
              "%A, %b %e, %H:%M",
              "%A, %b %e, %H:%M",
              "-%H:%M"
            ],
            day: [
              "%A, %b %e, %Y",
              "%A, %b %e",
              "-%A, %b %e, %Y"
            ],
            week: [
              "Week from %A, %b %e, %Y",
              "%A, %b %e",
              "-%A, %b %e, %Y"
            ],
            month: [
              "%B %Y",
              "%B",
              "-%B %Y"
            ],
            year: [
              "%Y",
              "%Y",
              "-%Y"
            ]
          }
          // smoothed = false, // enable this for navigator series only
        };
        var seriesSpecific = {
          line: {},
          spline: {},
          area: {},
          areaspline: {},
          arearange: {},
          column: {
            groupPixelWidth: 10
          },
          columnrange: {
            groupPixelWidth: 10
          },
          candlestick: {
            groupPixelWidth: 10
          },
          ohlc: {
            groupPixelWidth: 5
          },
          hlc: {
            groupPixelWidth: 5
            // Move to HeikinAshiSeries.ts aftre refactoring data grouping.
          },
          heikinashi: {
            groupPixelWidth: 10
          }
        };
        var units = [
          [
            "millisecond",
            [1, 2, 5, 10, 20, 25, 50, 100, 200, 500]
            // allowed multiples
          ],
          [
            "second",
            [1, 2, 5, 10, 15, 30]
          ],
          [
            "minute",
            [1, 2, 5, 10, 15, 30]
          ],
          [
            "hour",
            [1, 2, 3, 4, 6, 8, 12]
          ],
          [
            "day",
            [1]
          ],
          [
            "week",
            [1]
          ],
          [
            "month",
            [1, 3, 6]
          ],
          [
            "year",
            null
          ]
        ];
        var DataGroupingDefaults = {
          common,
          seriesSpecific,
          units
        };
        return DataGroupingDefaults;
      });
      _registerModule(_modules, "Extensions/DataGrouping/DataGroupingAxisComposition.js", [_modules["Extensions/DataGrouping/DataGroupingDefaults.js"], _modules["Core/Utilities.js"]], function(DataGroupingDefaults, U) {
        var addEvent = U.addEvent, extend = U.extend, merge = U.merge, pick = U.pick;
        var composedMembers = [];
        var AxisConstructor;
        function applyGrouping(e) {
          var axis = this, series = axis.series;
          series.forEach(function(series2) {
            series2.groupPixelWidth = void 0;
          });
          series.forEach(function(series2) {
            series2.groupPixelWidth = axis.getGroupPixelWidth && axis.getGroupPixelWidth();
            if (series2.groupPixelWidth) {
              series2.hasProcessed = true;
            }
            series2.applyGrouping(!!e.hasExtremesChanged);
          });
        }
        function compose(AxisClass) {
          AxisConstructor = AxisClass;
          if (composedMembers.indexOf(AxisClass) === -1) {
            composedMembers.push(AxisClass);
            addEvent(AxisClass, "afterSetScale", onAfterSetScale);
            addEvent(AxisClass, "postProcessData", applyGrouping);
            extend(AxisClass.prototype, {
              applyGrouping,
              getGroupPixelWidth,
              setDataGrouping
            });
          }
        }
        function getGroupPixelWidth() {
          var series = this.series;
          var i = series.length, groupPixelWidth = 0, doGrouping = false, dataLength, dgOptions;
          while (i--) {
            dgOptions = series[i].options.dataGrouping;
            if (dgOptions) {
              groupPixelWidth = Math.max(
                groupPixelWidth,
                // Fallback to commonOptions (#9693)
                pick(dgOptions.groupPixelWidth, DataGroupingDefaults.common.groupPixelWidth)
              );
              dataLength = (series[i].processedXData || series[i].data).length;
              if (series[i].groupPixelWidth || dataLength > this.chart.plotSizeX / groupPixelWidth || dataLength && dgOptions.forced) {
                doGrouping = true;
              }
            }
          }
          return doGrouping ? groupPixelWidth : 0;
        }
        function onAfterSetScale() {
          this.series.forEach(function(series) {
            series.hasProcessed = false;
          });
        }
        function setDataGrouping(dataGrouping, redraw) {
          var axis = this;
          var i;
          redraw = pick(redraw, true);
          if (!dataGrouping) {
            dataGrouping = {
              forced: false,
              units: null
            };
          }
          if (this instanceof AxisConstructor) {
            i = this.series.length;
            while (i--) {
              this.series[i].update({
                dataGrouping
              }, false);
            }
          } else {
            this.chart.options.series.forEach(function(seriesOptions) {
              seriesOptions.dataGrouping = typeof dataGrouping === "boolean" ? dataGrouping : merge(dataGrouping, seriesOptions.dataGrouping);
            });
          }
          if (axis.ordinal) {
            axis.ordinal.slope = void 0;
          }
          if (redraw) {
            this.chart.redraw();
          }
        }
        var DataGroupingAxisComposition = {
          compose
        };
        return DataGroupingAxisComposition;
      });
      _registerModule(_modules, "Extensions/DataGrouping/DataGroupingSeriesComposition.js", [_modules["Extensions/DataGrouping/ApproximationRegistry.js"], _modules["Extensions/DataGrouping/DataGroupingDefaults.js"], _modules["Core/Axis/DateTimeAxis.js"], _modules["Core/Defaults.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(ApproximationRegistry, DataGroupingDefaults, DateTimeAxis, D, SeriesRegistry, U) {
        var seriesProto = SeriesRegistry.series.prototype;
        var addEvent = U.addEvent, defined = U.defined, error = U.error, extend = U.extend, isNumber = U.isNumber, merge = U.merge, pick = U.pick;
        var baseGeneratePoints = seriesProto.generatePoints;
        var composedMembers = [];
        function adjustExtremes(xAxis, groupedXData) {
          if (defined(groupedXData[0]) && isNumber(xAxis.min) && isNumber(xAxis.dataMin) && groupedXData[0] < xAxis.min) {
            if (!defined(xAxis.options.min) && xAxis.min <= xAxis.dataMin || xAxis.min === xAxis.dataMin) {
              xAxis.min = Math.min(groupedXData[0], xAxis.min);
            }
            xAxis.dataMin = Math.min(groupedXData[0], xAxis.dataMin);
          }
          if (defined(groupedXData[groupedXData.length - 1]) && isNumber(xAxis.max) && isNumber(xAxis.dataMax) && groupedXData[groupedXData.length - 1] > xAxis.max) {
            if (!defined(xAxis.options.max) && isNumber(xAxis.dataMax) && xAxis.max >= xAxis.dataMax || xAxis.max === xAxis.dataMax) {
              xAxis.max = Math.max(groupedXData[groupedXData.length - 1], xAxis.max);
            }
            xAxis.dataMax = Math.max(groupedXData[groupedXData.length - 1], xAxis.dataMax);
          }
        }
        function anchorPoints(series, groupedXData, xMax) {
          var options = series.options, dataGroupingOptions = options.dataGrouping, totalRange = series.currentDataGrouping && series.currentDataGrouping.gapSize;
          var i;
          if (dataGroupingOptions && series.xData && totalRange && series.groupMap) {
            var groupedDataLength = groupedXData.length - 1, anchor = dataGroupingOptions.anchor, firstAnchor = pick(
              dataGroupingOptions.firstAnchor,
              anchor
            ), lastAnchor = pick(
              dataGroupingOptions.lastAnchor,
              anchor
            );
            if (anchor && anchor !== "start") {
              var shiftInterval = totalRange * {
                middle: 0.5,
                end: 1
              }[anchor];
              i = groupedXData.length - 1;
              while (i-- && i > 0) {
                groupedXData[i] += shiftInterval;
              }
            }
            if (firstAnchor && firstAnchor !== "start" && series.xData[0] >= groupedXData[0]) {
              var groupStart = series.groupMap[0].start, groupLength = series.groupMap[0].length;
              var firstGroupstEnd = void 0;
              if (isNumber(groupStart) && isNumber(groupLength)) {
                firstGroupstEnd = groupStart + (groupLength - 1);
              }
              groupedXData[0] = {
                middle: groupedXData[0] + 0.5 * totalRange,
                end: groupedXData[0] + totalRange,
                firstPoint: series.xData[0],
                lastPoint: firstGroupstEnd && series.xData[firstGroupstEnd]
              }[firstAnchor];
            }
            if (lastAnchor && lastAnchor !== "start" && totalRange && groupedXData[groupedDataLength] >= xMax - totalRange) {
              var lastGroupStart = series.groupMap[series.groupMap.length - 1].start;
              groupedXData[groupedDataLength] = {
                middle: groupedXData[groupedDataLength] + 0.5 * totalRange,
                end: groupedXData[groupedDataLength] + totalRange,
                firstPoint: lastGroupStart && series.xData[lastGroupStart],
                lastPoint: series.xData[series.xData.length - 1]
              }[lastAnchor];
            }
          }
        }
        function applyGrouping(hasExtremesChanged) {
          var series = this, chart = series.chart, options = series.options, dataGroupingOptions = options.dataGrouping, groupingEnabled = series.allowDG !== false && dataGroupingOptions && pick(
            dataGroupingOptions.enabled,
            chart.options.isStock
          ), visible = series.visible || !chart.options.chart.ignoreHiddenSeries, lastDataGrouping = this.currentDataGrouping;
          var currentDataGrouping, croppedData, revertRequireSorting = false;
          if (groupingEnabled && !series.requireSorting) {
            series.requireSorting = revertRequireSorting = true;
          }
          var skip = skipDataGrouping(
            series,
            hasExtremesChanged
          ) === false || !groupingEnabled;
          if (revertRequireSorting) {
            series.requireSorting = false;
          }
          if (!skip) {
            series.destroyGroupedData();
            var processedXData = dataGroupingOptions.groupAll ? series.xData : series.processedXData, processedYData = dataGroupingOptions.groupAll ? series.yData : series.processedYData, plotSizeX = chart.plotSizeX, xAxis = series.xAxis, ordinal = xAxis.options.ordinal, groupPixelWidth = series.groupPixelWidth;
            var i = void 0, hasGroupedData = void 0;
            if (groupPixelWidth && processedXData && processedXData.length && plotSizeX) {
              hasGroupedData = true;
              series.isDirty = true;
              series.points = null;
              var extremes = xAxis.getExtremes(), xMin = extremes.min, xMax = extremes.max, groupIntervalFactor = ordinal && xAxis.ordinal && xAxis.ordinal.getGroupIntervalFactor(
                xMin,
                xMax,
                series
              ) || 1, interval = groupPixelWidth * (xMax - xMin) / plotSizeX * groupIntervalFactor, groupPositions = xAxis.getTimeTicks(
                DateTimeAxis.Additions.prototype.normalizeTimeTickInterval(
                  interval,
                  dataGroupingOptions.units || DataGroupingDefaults.units
                ),
                // Processed data may extend beyond axis (#4907)
                Math.min(
                  xMin,
                  processedXData[0]
                ),
                Math.max(
                  xMax,
                  processedXData[processedXData.length - 1]
                ),
                xAxis.options.startOfWeek,
                processedXData,
                series.closestPointRange
              ), groupedData = seriesProto.groupData.apply(
                series,
                [
                  processedXData,
                  processedYData,
                  groupPositions,
                  dataGroupingOptions.approximation
                ]
              );
              var groupedXData = groupedData.groupedXData, groupedYData = groupedData.groupedYData, gapSize = 0;
              if (dataGroupingOptions && dataGroupingOptions.smoothed && groupedXData.length) {
                dataGroupingOptions.firstAnchor = "firstPoint";
                dataGroupingOptions.anchor = "middle";
                dataGroupingOptions.lastAnchor = "lastPoint";
                error(32, false, chart, {
                  "dataGrouping.smoothed": "use dataGrouping.anchor"
                });
              }
              anchorPoints(series, groupedXData, xMax);
              for (i = 1; i < groupPositions.length; i++) {
                if (!groupPositions.info.segmentStarts || groupPositions.info.segmentStarts.indexOf(i) === -1) {
                  gapSize = Math.max(groupPositions[i] - groupPositions[i - 1], gapSize);
                }
              }
              currentDataGrouping = groupPositions.info;
              currentDataGrouping.gapSize = gapSize;
              series.closestPointRange = groupPositions.info.totalRange;
              series.groupMap = groupedData.groupMap;
              if (visible) {
                adjustExtremes(xAxis, groupedXData);
              }
              if (dataGroupingOptions.groupAll) {
                series.allGroupedData = groupedYData;
                croppedData = series.cropData(
                  groupedXData,
                  groupedYData,
                  xAxis.min,
                  xAxis.max,
                  1
                  // Ordinal xAxis will remove left-most points otherwise
                );
                groupedXData = croppedData.xData;
                groupedYData = croppedData.yData;
                series.cropStart = croppedData.start;
              }
              series.processedXData = groupedXData;
              series.processedYData = groupedYData;
            } else {
              series.groupMap = null;
            }
            series.hasGroupedData = hasGroupedData;
            series.currentDataGrouping = currentDataGrouping;
            series.preventGraphAnimation = (lastDataGrouping && lastDataGrouping.totalRange) !== (currentDataGrouping && currentDataGrouping.totalRange);
          }
        }
        function compose(SeriesClass) {
          var PointClass = SeriesClass.prototype.pointClass;
          if (composedMembers.indexOf(PointClass) === -1) {
            composedMembers.push(PointClass);
            addEvent(PointClass, "update", function() {
              if (this.dataGroup) {
                error(24, false, this.series.chart);
                return false;
              }
            });
          }
          if (composedMembers.indexOf(SeriesClass) === -1) {
            composedMembers.push(SeriesClass);
            addEvent(SeriesClass, "afterSetOptions", onAfterSetOptions);
            addEvent(SeriesClass, "destroy", destroyGroupedData);
            extend(SeriesClass.prototype, {
              applyGrouping,
              destroyGroupedData,
              generatePoints,
              getDGApproximation,
              groupData
            });
          }
        }
        function destroyGroupedData() {
          if (this.groupedData) {
            this.groupedData.forEach(function(point, i) {
              if (point) {
                this.groupedData[i] = point.destroy ? point.destroy() : null;
              }
            }, this);
            this.groupedData.length = 0;
          }
        }
        function generatePoints() {
          baseGeneratePoints.apply(this);
          this.destroyGroupedData();
          this.groupedData = this.hasGroupedData ? this.points : null;
        }
        function getDGApproximation() {
          if (this.is("arearange")) {
            return "range";
          }
          if (this.is("ohlc")) {
            return "ohlc";
          }
          if (this.is("hlc")) {
            return "hlc";
          }
          if (this.is("column")) {
            return "sum";
          }
          return "average";
        }
        function groupData(xData, yData, groupPositions, approximation) {
          var series = this, data = series.data, dataOptions = series.options && series.options.data, groupedXData = [], groupedYData = [], groupMap = [], dataLength = xData.length, handleYData = !!yData, values = [], pointArrayMap = series.pointArrayMap, pointArrayMapLength = pointArrayMap && pointArrayMap.length, extendedPointArrayMap = ["x"].concat(pointArrayMap || ["y"]), groupAll = this.options.dataGrouping && this.options.dataGrouping.groupAll;
          var pointX, pointY, groupedY, pos = 0, start = 0;
          var approximationFn = typeof approximation === "function" ? approximation : approximation && ApproximationRegistry[approximation] ? ApproximationRegistry[approximation] : ApproximationRegistry[series.getDGApproximation && series.getDGApproximation() || "average"];
          if (pointArrayMapLength) {
            var len = pointArrayMap.length;
            while (len--) {
              values.push([]);
            }
          } else {
            values.push([]);
          }
          var valuesLen = pointArrayMapLength || 1;
          for (var i = 0; i <= dataLength; i++) {
            if (xData[i] < groupPositions[0]) {
              continue;
            }
            while (typeof groupPositions[pos + 1] !== "undefined" && xData[i] >= groupPositions[pos + 1] || i === dataLength) {
              pointX = groupPositions[pos];
              series.dataGroupInfo = {
                start: groupAll ? start : series.cropStart + start,
                length: values[0].length
              };
              groupedY = approximationFn.apply(series, values);
              if (series.pointClass && !defined(series.dataGroupInfo.options)) {
                series.dataGroupInfo.options = merge(series.pointClass.prototype.optionsToObject.call({ series }, series.options.data[series.cropStart + start]));
                extendedPointArrayMap.forEach(function(key) {
                  delete series.dataGroupInfo.options[key];
                });
              }
              if (typeof groupedY !== "undefined") {
                groupedXData.push(pointX);
                groupedYData.push(groupedY);
                groupMap.push(series.dataGroupInfo);
              }
              start = i;
              for (var j = 0; j < valuesLen; j++) {
                values[j].length = 0;
                values[j].hasNulls = false;
              }
              pos += 1;
              if (i === dataLength) {
                break;
              }
            }
            if (i === dataLength) {
              break;
            }
            if (pointArrayMap) {
              var index = series.options.dataGrouping && series.options.dataGrouping.groupAll ? i : series.cropStart + i, point = data && data[index] || series.pointClass.prototype.applyOptions.apply(
                {
                  series
                },
                [dataOptions[index]]
              );
              var val = void 0;
              for (var j = 0; j < pointArrayMapLength; j++) {
                val = point[pointArrayMap[j]];
                if (isNumber(val)) {
                  values[j].push(val);
                } else if (val === null) {
                  values[j].hasNulls = true;
                }
              }
            } else {
              pointY = handleYData ? yData[i] : null;
              if (isNumber(pointY)) {
                values[0].push(pointY);
              } else if (pointY === null) {
                values[0].hasNulls = true;
              }
            }
          }
          return {
            groupedXData,
            groupedYData,
            groupMap
          };
        }
        function onAfterSetOptions(e) {
          var options = e.options, type = this.type, plotOptions = this.chart.options.plotOptions, baseOptions = this.useCommonDataGrouping && DataGroupingDefaults.common, seriesSpecific = DataGroupingDefaults.seriesSpecific;
          var defaultOptions = D.defaultOptions.plotOptions[type].dataGrouping;
          if (plotOptions && (seriesSpecific[type] || baseOptions)) {
            var rangeSelector = this.chart.rangeSelector;
            if (!defaultOptions) {
              defaultOptions = merge(DataGroupingDefaults.common, seriesSpecific[type]);
            }
            options.dataGrouping = merge(
              baseOptions,
              defaultOptions,
              plotOptions.series && plotOptions.series.dataGrouping,
              // #1228
              // Set by the StockChart constructor:
              plotOptions[type].dataGrouping,
              this.userOptions.dataGrouping,
              !options.isInternal && rangeSelector && isNumber(rangeSelector.selected) && rangeSelector.buttonOptions[rangeSelector.selected].dataGrouping
            );
          }
        }
        function skipDataGrouping(series, force) {
          return !(series.isCartesian && !series.isDirty && !series.xAxis.isDirty && !series.yAxis.isDirty && !force);
        }
        var DataGroupingSeriesComposition = {
          compose,
          groupData
        };
        return DataGroupingSeriesComposition;
      });
      _registerModule(_modules, "Extensions/DataGrouping/DataGrouping.js", [_modules["Extensions/DataGrouping/DataGroupingAxisComposition.js"], _modules["Extensions/DataGrouping/DataGroupingDefaults.js"], _modules["Extensions/DataGrouping/DataGroupingSeriesComposition.js"], _modules["Core/FormatUtilities.js"], _modules["Core/Utilities.js"]], function(DataGroupingAxisComposition, DataGroupingDefaults, DataGroupingSeriesComposition, F, U) {
        var format = F.format;
        var addEvent = U.addEvent, extend = U.extend, isNumber = U.isNumber;
        var composedMembers = [];
        function compose(AxisClass, SeriesClass, TooltipClass) {
          DataGroupingAxisComposition.compose(AxisClass);
          DataGroupingSeriesComposition.compose(SeriesClass);
          if (composedMembers.indexOf(TooltipClass) === -1) {
            composedMembers.push(TooltipClass);
            addEvent(TooltipClass, "headerFormatter", onTooltipHeaderFormatter);
          }
        }
        function onTooltipHeaderFormatter(e) {
          var chart = this.chart, time = chart.time, labelConfig = e.labelConfig, series = labelConfig.series, options = series.options, tooltipOptions = series.tooltipOptions, dataGroupingOptions = options.dataGrouping, xAxis = series.xAxis;
          var xDateFormat = tooltipOptions.xDateFormat, xDateFormatEnd, currentDataGrouping, dateTimeLabelFormats, labelFormats, formattedKey, formatString = tooltipOptions[e.isFooter ? "footerFormat" : "headerFormat"];
          if (xAxis && xAxis.options.type === "datetime" && dataGroupingOptions && isNumber(labelConfig.key)) {
            currentDataGrouping = series.currentDataGrouping;
            dateTimeLabelFormats = dataGroupingOptions.dateTimeLabelFormats || // Fallback to commonOptions (#9693)
            DataGroupingDefaults.common.dateTimeLabelFormats;
            if (currentDataGrouping) {
              labelFormats = dateTimeLabelFormats[currentDataGrouping.unitName];
              if (currentDataGrouping.count === 1) {
                xDateFormat = labelFormats[0];
              } else {
                xDateFormat = labelFormats[1];
                xDateFormatEnd = labelFormats[2];
              }
            } else if (!xDateFormat && dateTimeLabelFormats && xAxis.dateTime) {
              xDateFormat = xAxis.dateTime.getXDateFormat(labelConfig.x, tooltipOptions.dateTimeLabelFormats);
            }
            formattedKey = time.dateFormat(xDateFormat, labelConfig.key);
            if (xDateFormatEnd) {
              formattedKey += time.dateFormat(xDateFormatEnd, labelConfig.key + currentDataGrouping.totalRange - 1);
            }
            if (series.chart.styledMode) {
              formatString = this.styledModeFormat(formatString);
            }
            e.text = format(formatString, {
              point: extend(labelConfig.point, { key: formattedKey }),
              series
            }, chart);
            e.preventDefault();
          }
        }
        var DataGroupingComposition = {
          compose,
          groupData: DataGroupingSeriesComposition.groupData
        };
        "";
        "";
        return DataGroupingComposition;
      });
      _registerModule(_modules, "masters/modules/datagrouping.src.js", [_modules["Core/Globals.js"], _modules["Extensions/DataGrouping/ApproximationDefaults.js"], _modules["Extensions/DataGrouping/ApproximationRegistry.js"], _modules["Extensions/DataGrouping/DataGrouping.js"]], function(Highcharts3, ApproximationDefaults, ApproximationRegistry, DataGrouping) {
        var G = Highcharts3;
        G.dataGrouping = {
          approximationDefaults: ApproximationDefaults,
          approximations: ApproximationRegistry
        };
        DataGrouping.compose(G.Axis, G.Series, G.Tooltip);
      });
      _registerModule(_modules, "Series/DataModifyComposition.js", [_modules["Core/Axis/Axis.js"], _modules["Core/Series/Point.js"], _modules["Core/Series/Series.js"], _modules["Core/Utilities.js"]], function(Axis, Point, Series, U) {
        var pointTooltipFormatter = Point.prototype.tooltipFormatter;
        var addEvent = U.addEvent, arrayMax = U.arrayMax, arrayMin = U.arrayMin, correctFloat = U.correctFloat, defined = U.defined, isArray = U.isArray, isNumber = U.isNumber, isString = U.isString, pick = U.pick;
        var DataModifyComposition;
        (function(DataModifyComposition2) {
          var composedClasses = [];
          function compose(SeriesClass, AxisClass, PointClass) {
            if (composedClasses.indexOf(SeriesClass) === -1) {
              composedClasses.push(SeriesClass);
              var seriesProto = SeriesClass.prototype;
              seriesProto.setCompare = seriesSetCompare;
              seriesProto.setCumulative = seriesSetCumulative;
              addEvent(SeriesClass, "afterInit", afterInit);
              addEvent(SeriesClass, "afterGetExtremes", afterGetExtremes);
              addEvent(SeriesClass, "afterProcessData", afterProcessData);
            }
            if (composedClasses.indexOf(AxisClass) === -1) {
              composedClasses.push(AxisClass);
              var axisProto = AxisClass.prototype;
              axisProto.setCompare = axisSetCompare;
              axisProto.setModifier = setModifier;
              axisProto.setCumulative = axisSetCumulative;
            }
            if (composedClasses.indexOf(PointClass) === -1) {
              composedClasses.push(PointClass);
              var pointProto = PointClass.prototype;
              pointProto.tooltipFormatter = tooltipFormatter;
            }
            return SeriesClass;
          }
          DataModifyComposition2.compose = compose;
          function setModifier(mode, modeState, redraw) {
            if (!this.isXAxis) {
              this.series.forEach(function(series) {
                if (mode === "compare" && typeof modeState !== "boolean") {
                  series.setCompare(modeState, false);
                } else if (mode === "cumulative" && !isString(modeState)) {
                  series.setCumulative(modeState, false);
                }
              });
              if (pick(redraw, true)) {
                this.chart.redraw();
              }
            }
          }
          function tooltipFormatter(pointFormat) {
            var point = this, numberFormatter = point.series.chart.numberFormatter, replace = function(value) {
              pointFormat = pointFormat.replace("{point." + value + "}", (point[value] > 0 && value === "change" ? "+" : "") + numberFormatter(point[value], pick(point.series.tooltipOptions.changeDecimals, 2)));
            };
            if (defined(point.change)) {
              replace("change");
            }
            if (defined(point.cumulativeSum)) {
              replace("cumulativeSum");
            }
            return pointTooltipFormatter.apply(this, [pointFormat]);
          }
          function afterInit() {
            var compare = this.options.compare;
            var dataModify;
            if (compare === "percent" || compare === "value" || this.options.cumulative) {
              dataModify = new Additions(this);
              if (compare === "percent" || compare === "value") {
                dataModify.initCompare(compare);
              } else {
                dataModify.initCumulative();
              }
            }
            this.dataModify = dataModify;
          }
          function afterGetExtremes(e) {
            var dataExtremes = e.dataExtremes, activeYData = dataExtremes.activeYData;
            if (this.dataModify && dataExtremes) {
              var extremes = void 0;
              if (this.options.compare) {
                extremes = [
                  this.dataModify.modifyValue(dataExtremes.dataMin),
                  this.dataModify.modifyValue(dataExtremes.dataMax)
                ];
              } else if (this.options.cumulative && isArray(activeYData) && // If only one y visible, sum doesn't change
              // so no need to change extremes
              activeYData.length >= 2) {
                extremes = Additions.getCumulativeExtremes(activeYData);
              }
              if (extremes) {
                dataExtremes.dataMin = arrayMin(extremes);
                dataExtremes.dataMax = arrayMax(extremes);
              }
            }
          }
          function seriesSetCompare(compare, redraw) {
            this.options.compare = this.userOptions.compare = compare;
            this.update({}, pick(redraw, true));
            if (this.dataModify && (compare === "value" || compare === "percent")) {
              this.dataModify.initCompare(compare);
            } else {
              this.points.forEach(function(point) {
                delete point.change;
              });
            }
          }
          function afterProcessData() {
            var series = this;
            if (series.xAxis && // not pies
            series.processedYData && series.dataModify) {
              var processedXData = series.processedXData, processedYData = series.processedYData, length_1 = processedYData.length, compareStart = series.options.compareStart === true ? 0 : 1;
              var keyIndex = -1, i = void 0;
              if (series.pointArrayMap) {
                keyIndex = series.pointArrayMap.indexOf(series.options.pointValKey || series.pointValKey || "y");
              }
              for (i = 0; i < length_1 - compareStart; i++) {
                var compareValue = processedYData[i] && keyIndex > -1 ? processedYData[i][keyIndex] : processedYData[i];
                if (isNumber(compareValue) && compareValue !== 0 && processedXData[i + compareStart] >= (series.xAxis.min || 0)) {
                  series.dataModify.compareValue = compareValue;
                  break;
                }
              }
            }
          }
          function axisSetCompare(compare, redraw) {
            this.setModifier("compare", compare, redraw);
          }
          function seriesSetCumulative(cumulative, redraw) {
            cumulative = pick(cumulative, false);
            this.options.cumulative = this.userOptions.cumulative = cumulative;
            this.update({}, pick(redraw, true));
            if (this.dataModify) {
              this.dataModify.initCumulative();
            } else {
              this.points.forEach(function(point) {
                delete point.cumulativeSum;
              });
            }
          }
          function axisSetCumulative(cumulative, redraw) {
            this.setModifier("cumulative", cumulative, redraw);
          }
          var Additions = (
            /** @class */
            (function() {
              function Additions2(series) {
                this.series = series;
              }
              Additions2.prototype.modifyValue = function() {
                return 0;
              };
              Additions2.getCumulativeExtremes = function(activeYData) {
                var cumulativeDataMin = Infinity, cumulativeDataMax = -Infinity;
                activeYData.reduce(function(prev, cur) {
                  var sum = prev + cur;
                  cumulativeDataMin = Math.min(cumulativeDataMin, sum, prev);
                  cumulativeDataMax = Math.max(cumulativeDataMax, sum, prev);
                  return sum;
                });
                return [cumulativeDataMin, cumulativeDataMax];
              };
              Additions2.prototype.initCompare = function(compare) {
                this.modifyValue = function(value, index) {
                  if (value === null) {
                    value = 0;
                  }
                  var compareValue = this.compareValue;
                  if (typeof value !== "undefined" && typeof compareValue !== "undefined") {
                    if (compare === "value") {
                      value -= compareValue;
                    } else {
                      var compareBase = this.series.options.compareBase;
                      value = 100 * (value / compareValue) - (compareBase === 100 ? 0 : 100);
                    }
                    if (typeof index !== "undefined") {
                      var point = this.series.points[index];
                      if (point) {
                        point.change = value;
                      }
                    }
                    return value;
                  }
                  return 0;
                };
              };
              Additions2.prototype.initCumulative = function() {
                this.modifyValue = function(value, index) {
                  if (value === null) {
                    value = 0;
                  }
                  if (value !== void 0 && index !== void 0) {
                    var prevPoint = index > 0 ? this.series.points[index - 1] : null;
                    if (prevPoint && prevPoint.cumulativeSum) {
                      value = correctFloat(prevPoint.cumulativeSum + value);
                    }
                    var point = this.series.points[index];
                    if (point) {
                      point.cumulativeSum = value;
                    }
                    return value;
                  }
                  return 0;
                };
              };
              return Additions2;
            })()
          );
          DataModifyComposition2.Additions = Additions;
        })(DataModifyComposition || (DataModifyComposition = {}));
        "";
        return DataModifyComposition;
      });
      _registerModule(_modules, "Core/Axis/NavigatorAxisComposition.js", [_modules["Core/Globals.js"], _modules["Core/Utilities.js"]], function(H, U) {
        var isTouchDevice = H.isTouchDevice;
        var addEvent = U.addEvent, correctFloat = U.correctFloat, defined = U.defined, isNumber = U.isNumber, pick = U.pick;
        var composedClasses = [];
        function onAxisInit() {
          var axis = this;
          if (!axis.navigatorAxis) {
            axis.navigatorAxis = new NavigatorAxisAdditions(axis);
          }
        }
        function onAxisZoom(e) {
          var axis = this, chart = axis.chart, chartOptions = chart.options, navigator = chartOptions.navigator, navigatorAxis = axis.navigatorAxis, pinchType = chartOptions.chart.zooming.pinchType, rangeSelector = chartOptions.rangeSelector, zoomType = chartOptions.chart.zooming.type;
          if (axis.isXAxis && (navigator && navigator.enabled || rangeSelector && rangeSelector.enabled)) {
            if (zoomType === "y") {
              e.zoomed = false;
            } else if ((!isTouchDevice && zoomType === "xy" || isTouchDevice && pinchType === "xy") && axis.options.range) {
              var previousZoom = navigatorAxis.previousZoom;
              if (defined(e.newMin)) {
                navigatorAxis.previousZoom = [axis.min, axis.max];
              } else if (previousZoom) {
                e.newMin = previousZoom[0];
                e.newMax = previousZoom[1];
                navigatorAxis.previousZoom = void 0;
              }
            }
          }
          if (typeof e.zoomed !== "undefined") {
            e.preventDefault();
          }
        }
        var NavigatorAxisAdditions = (
          /** @class */
          (function() {
            function NavigatorAxisAdditions2(axis) {
              this.axis = axis;
            }
            NavigatorAxisAdditions2.compose = function(AxisClass) {
              if (composedClasses.indexOf(AxisClass) === -1) {
                composedClasses.push(AxisClass);
                AxisClass.keepProps.push("navigatorAxis");
                addEvent(AxisClass, "init", onAxisInit);
                addEvent(AxisClass, "zoom", onAxisZoom);
              }
            };
            NavigatorAxisAdditions2.prototype.destroy = function() {
              this.axis = void 0;
            };
            NavigatorAxisAdditions2.prototype.toFixedRange = function(pxMin, pxMax, fixedMin, fixedMax) {
              var axis = this.axis, chart = axis.chart;
              var newMin = pick(
                fixedMin,
                axis.translate(
                  pxMin,
                  true,
                  !axis.horiz
                )
              ), newMax = pick(
                fixedMax,
                axis.translate(
                  pxMax,
                  true,
                  !axis.horiz
                )
              );
              var fixedRange = chart && chart.fixedRange, halfPointRange = (axis.pointRange || 0) / 2, changeRatio = fixedRange && (newMax - newMin) / fixedRange;
              if (!defined(fixedMin)) {
                newMin = correctFloat(newMin + halfPointRange);
              }
              if (!defined(fixedMax)) {
                newMax = correctFloat(newMax - halfPointRange);
              }
              if (changeRatio > 0.7 && changeRatio < 1.3) {
                if (fixedMax) {
                  newMin = newMax - fixedRange;
                } else {
                  newMax = newMin + fixedRange;
                }
              }
              if (!isNumber(newMin) || !isNumber(newMax)) {
                newMin = newMax = void 0;
              }
              return {
                min: newMin,
                max: newMax
              };
            };
            return NavigatorAxisAdditions2;
          })()
        );
        return NavigatorAxisAdditions;
      });
      _registerModule(_modules, "Stock/Navigator/NavigatorDefaults.js", [_modules["Core/Color/Color.js"], _modules["Core/Series/SeriesRegistry.js"]], function(Color, SeriesRegistry) {
        var color = Color.parse;
        var seriesTypes = SeriesRegistry.seriesTypes;
        var NavigatorDefaults = {
          /**
           * Whether the navigator and scrollbar should adapt to updated data
           * in the base X axis. When loading data async, as in the demo below,
           * this should be `false`. Otherwise new data will trigger navigator
           * redraw, which will cause unwanted looping. In the demo below, the
           * data in the navigator is set only once. On navigating, only the main
           * chart content is updated.
           *
           * @sample {highstock} stock/demo/lazy-loading/
           *         Set to false with async data loading
           *
           * @type      {boolean}
           * @default   true
           * @apioption navigator.adaptToUpdatedData
           */
          /**
           * An integer identifying the index to use for the base series, or a
           * string representing the id of the series.
           *
           * **Note**: As of Highcharts 5.0, this is now a deprecated option.
           * Prefer [series.showInNavigator](#plotOptions.series.showInNavigator).
           *
           * @see [series.showInNavigator](#plotOptions.series.showInNavigator)
           *
           * @deprecated
           * @type      {number|string}
           * @default   0
           * @apioption navigator.baseSeries
           */
          /**
           * Enable or disable the navigator.
           *
           * @sample {highstock} stock/navigator/enabled/
           *         Disable the navigator
           *
           * @type      {boolean}
           * @default   true
           * @apioption navigator.enabled
           */
          /**
           * When the chart is inverted, whether to draw the navigator on the
           * opposite side.
           *
           * @type      {boolean}
           * @default   false
           * @since     5.0.8
           * @apioption navigator.opposite
           */
          /**
           * The height of the navigator.
           *
           * @sample {highstock} stock/navigator/height/
           *         A higher navigator
           */
          height: 40,
          /**
           * The distance from the nearest element, the X axis or X axis labels.
           *
           * @sample {highstock} stock/navigator/margin/
           *         A margin of 2 draws the navigator closer to the X axis labels
           */
          margin: 25,
          /**
           * Whether the mask should be inside the range marking the zoomed
           * range, or outside. In Highcharts Stock 1.x it was always `false`.
           *
           * @sample {highstock} stock/navigator/maskinside-false/
           *         False, mask outside
           *
           * @since   2.0
           */
          maskInside: true,
          /**
           * Options for the handles for dragging the zoomed area.
           *
           * @sample {highstock} stock/navigator/handles/
           *         Colored handles
           */
          handles: {
            /**
             * Width for handles.
             *
             * @sample {highstock} stock/navigator/styled-handles/
             *         Styled handles
             *
             * @since   6.0.0
             */
            width: 7,
            /**
             * Height for handles.
             *
             * @sample {highstock} stock/navigator/styled-handles/
             *         Styled handles
             *
             * @since   6.0.0
             */
            height: 15,
            /**
             * Array to define shapes of handles. 0-index for left, 1-index for
             * right.
             *
             * Additionally, the URL to a graphic can be given on this form:
             * `url(graphic.png)`. Note that for the image to be applied to
             * exported charts, its URL needs to be accessible by the export
             * server.
             *
             * Custom callbacks for symbol path generation can also be added to
             * `Highcharts.SVGRenderer.prototype.symbols`. The callback is then
             * used by its method name, as shown in the demo.
             *
             * @sample {highstock} stock/navigator/styled-handles/
             *         Styled handles
             *
             * @type    {Array<string>}
             * @default ["navigator-handle", "navigator-handle"]
             * @since   6.0.0
             */
            symbols: ["navigator-handle", "navigator-handle"],
            /**
             * Allows to enable/disable handles.
             *
             * @since   6.0.0
             */
            enabled: true,
            /**
             * The width for the handle border and the stripes inside.
             *
             * @sample {highstock} stock/navigator/styled-handles/
             *         Styled handles
             *
             * @since     6.0.0
             * @apioption navigator.handles.lineWidth
             */
            lineWidth: 1,
            /**
             * The fill for the handle.
             *
             * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
             */
            backgroundColor: "#f2f2f2",
            /**
             * The stroke for the handle border and the stripes inside.
             *
             * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
             */
            borderColor: "#999999"
            /* Palette.neutralColor40 */
          },
          /**
           * The color of the mask covering the areas of the navigator series
           * that are currently not visible in the main series. The default
           * color is bluish with an opacity of 0.3 to see the series below.
           *
           * @see In styled mode, the mask is styled with the
           *      `.highcharts-navigator-mask` and
           *      `.highcharts-navigator-mask-inside` classes.
           *
           * @sample {highstock} stock/navigator/maskfill/
           *         Blue, semi transparent mask
           *
           * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           * @default rgba(102,133,194,0.3)
           */
          maskFill: color(
            "#6685c2"
            /* Palette.highlightColor60 */
          ).setOpacity(0.3).get(),
          /**
           * The color of the line marking the currently zoomed area in the
           * navigator.
           *
           * @sample {highstock} stock/navigator/outline/
           *         2px blue outline
           *
           * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           * @default #cccccc
           */
          outlineColor: "#cccccc",
          /**
           * The width of the line marking the currently zoomed area in the
           * navigator.
           *
           * @see In styled mode, the outline stroke width is set with the
           *      `.highcharts-navigator-outline` class.
           *
           * @sample {highstock} stock/navigator/outline/
           *         2px blue outline
           *
           * @type    {number}
           */
          outlineWidth: 1,
          /**
           * Options for the navigator series. Available options are the same
           * as any series, documented at [plotOptions](#plotOptions.series)
           * and [series](#series).
           *
           * Unless data is explicitly defined on navigator.series, the data
           * is borrowed from the first series in the chart.
           *
           * Default series options for the navigator series are:
           * ```js
           * series: {
           *     type: 'areaspline',
           *     fillOpacity: 0.05,
           *     dataGrouping: {
           *         smoothed: true
           *     },
           *     lineWidth: 1,
           *     marker: {
           *         enabled: false
           *     }
           * }
           * ```
           *
           * @see In styled mode, the navigator series is styled with the
           *      `.highcharts-navigator-series` class.
           *
           * @sample {highstock} stock/navigator/series-data/
           *         Using a separate data set for the navigator
           * @sample {highstock} stock/navigator/series/
           *         A green navigator series
           *
           * @type {*|Array<*>|Highcharts.SeriesOptionsType|Array<Highcharts.SeriesOptionsType>}
           */
          series: {
            /**
             * The type of the navigator series.
             *
             * Heads up:
             * In column-type navigator, zooming is limited to at least one
             * point with its `pointRange`.
             *
             * @sample {highstock} stock/navigator/column/
             *         Column type navigator
             *
             * @type    {string}
             * @default {highstock} `areaspline` if defined, otherwise `line`
             * @default {gantt} gantt
             */
            type: typeof seriesTypes.areaspline === "undefined" ? "line" : "areaspline",
            /**
             * The fill opacity of the navigator series.
             */
            fillOpacity: 0.05,
            /**
             * The pixel line width of the navigator series.
             */
            lineWidth: 1,
            /**
             * @ignore-option
             */
            compare: null,
            /**
             * Unless data is explicitly defined, the data is borrowed from the
             * first series in the chart.
             *
             * @type      {Array<number|Array<number|string|null>|object|null>}
             * @product   highstock
             * @apioption navigator.series.data
             */
            /**
             * Data grouping options for the navigator series.
             *
             * @extends plotOptions.series.dataGrouping
             */
            dataGrouping: {
              approximation: "average",
              enabled: true,
              groupPixelWidth: 2,
              // Replace smoothed property by anchors, #12455.
              firstAnchor: "firstPoint",
              anchor: "middle",
              lastAnchor: "lastPoint",
              // Day and week differs from plotOptions.series.dataGrouping
              units: [
                ["millisecond", [1, 2, 5, 10, 20, 25, 50, 100, 200, 500]],
                ["second", [1, 2, 5, 10, 15, 30]],
                ["minute", [1, 2, 5, 10, 15, 30]],
                ["hour", [1, 2, 3, 4, 6, 8, 12]],
                ["day", [1, 2, 3, 4]],
                ["week", [1, 2, 3]],
                ["month", [1, 3, 6]],
                ["year", null]
              ]
            },
            /**
             * Data label options for the navigator series. Data labels are
             * disabled by default on the navigator series.
             *
             * @extends plotOptions.series.dataLabels
             */
            dataLabels: {
              enabled: false,
              zIndex: 2
              // #1839
            },
            id: "highcharts-navigator-series",
            className: "highcharts-navigator-series",
            /**
             * Sets the fill color of the navigator series.
             *
             * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
             * @apioption navigator.series.color
             */
            /**
             * Line color for the navigator series. Allows setting the color
             * while disallowing the default candlestick setting.
             *
             * @type {Highcharts.ColorString|null}
             */
            lineColor: null,
            marker: {
              enabled: false
            },
            /**
             * Since Highcharts Stock v8, default value is the same as default
             * `pointRange` defined for a specific type (e.g. `null` for
             * column type).
             *
             * In Highcharts Stock version < 8, defaults to 0.
             *
             * @extends plotOptions.series.pointRange
             * @type {number|null}
             * @apioption navigator.series.pointRange
             */
            /**
             * The threshold option. Setting it to 0 will make the default
             * navigator area series draw its area from the 0 value and up.
             *
             * @type {number|null}
             */
            threshold: null
          },
          /**
           * Enable or disable navigator sticking to right, while adding new
           * points. If `undefined`, the navigator sticks to the axis maximum only
           * if it was already at the maximum prior to adding points.
           *
           * @type      {boolean}
           * @default   undefined
           * @since 10.2.1
           * @sample {highstock} stock/navigator/sticktomax-false/
           * stickToMax set to false
           * @apioption navigator.stickToMax
           */
          /**
           * Options for the navigator X axis. Default series options for the
           * navigator xAxis are:
           * ```js
           * xAxis: {
           *     tickWidth: 0,
           *     lineWidth: 0,
           *     gridLineWidth: 1,
           *     tickPixelInterval: 200,
           *     labels: {
           *            align: 'left',
           *         style: {
           *             color: '#888'
           *         },
           *         x: 3,
           *         y: -4
           *     }
           * }
           * ```
           *
           * @extends   xAxis
           * @excluding linkedTo, maxZoom, minRange, opposite, range, scrollbar,
           *            showEmpty, maxRange
           */
          xAxis: {
            /**
             * Additional range on the right side of the xAxis. Works similar to
             * xAxis.maxPadding, but value is set in milliseconds.
             * Can be set for both, main xAxis and navigator's xAxis.
             *
             * @since   6.0.0
             */
            overscroll: 0,
            className: "highcharts-navigator-xaxis",
            tickLength: 0,
            lineWidth: 0,
            gridLineColor: "#e6e6e6",
            gridLineWidth: 1,
            tickPixelInterval: 200,
            labels: {
              align: "left",
              /**
               * @type {Highcharts.CSSObject}
               */
              style: {
                /** @ignore */
                color: "#999999"
                /* Palette.neutralColor40 */
              },
              x: 3,
              y: -4
            },
            crosshair: false
          },
          /**
           * Options for the navigator Y axis. Default series options for the
           * navigator yAxis are:
           * ```js
           * yAxis: {
           *     gridLineWidth: 0,
           *     startOnTick: false,
           *     endOnTick: false,
           *     minPadding: 0.1,
           *     maxPadding: 0.1,
           *     labels: {
           *         enabled: false
           *     },
           *     title: {
           *         text: null
           *     },
           *     tickWidth: 0
           * }
           * ```
           *
           * @extends   yAxis
           * @excluding height, linkedTo, maxZoom, minRange, ordinal, range,
           *            showEmpty, scrollbar, top, units, maxRange, minLength,
           *            maxLength, resize
           */
          yAxis: {
            className: "highcharts-navigator-yaxis",
            gridLineWidth: 0,
            startOnTick: false,
            endOnTick: false,
            minPadding: 0.1,
            maxPadding: 0.1,
            labels: {
              enabled: false
            },
            crosshair: false,
            title: {
              text: null
            },
            tickLength: 0,
            tickWidth: 0
          }
        };
        "";
        return NavigatorDefaults;
      });
      _registerModule(_modules, "Stock/Navigator/NavigatorSymbols.js", [], function() {
        function navigatorHandle(_x, _y, width, height, options) {
          if (options === void 0) {
            options = {};
          }
          var halfWidth = options.width ? options.width / 2 : width, markerPosition = Math.round(halfWidth / 3) + 0.5;
          height = options.height || height;
          return [
            ["M", -halfWidth - 1, 0.5],
            ["L", halfWidth, 0.5],
            ["L", halfWidth, height + 0.5],
            ["L", -halfWidth - 1, height + 0.5],
            ["L", -halfWidth - 1, 0.5],
            ["M", -markerPosition, 4],
            ["L", -markerPosition, height - 3],
            ["M", markerPosition - 1, 4],
            ["L", markerPosition - 1, height - 3]
          ];
        }
        var NavigatorSymbols = {
          "navigator-handle": navigatorHandle
        };
        return NavigatorSymbols;
      });
      _registerModule(_modules, "Stock/Navigator/NavigatorComposition.js", [_modules["Core/Defaults.js"], _modules["Core/Globals.js"], _modules["Core/Axis/NavigatorAxisComposition.js"], _modules["Stock/Navigator/NavigatorDefaults.js"], _modules["Stock/Navigator/NavigatorSymbols.js"], _modules["Core/Renderer/RendererRegistry.js"], _modules["Core/Utilities.js"]], function(D, H, NavigatorAxisAdditions, NavigatorDefaults, NavigatorSymbols, RendererRegistry, U) {
        var defaultOptions = D.defaultOptions, setOptions = D.setOptions;
        var isTouchDevice = H.isTouchDevice;
        var getRendererType = RendererRegistry.getRendererType;
        var addEvent = U.addEvent, extend = U.extend, merge = U.merge, pick = U.pick;
        var composedClasses = [];
        var NavigatorConstructor;
        function compose(AxisClass, ChartClass, NavigatorClass, SeriesClass) {
          NavigatorAxisAdditions.compose(AxisClass);
          NavigatorConstructor = NavigatorClass;
          if (composedClasses.indexOf(ChartClass) === -1) {
            composedClasses.push(ChartClass);
            var chartProto = ChartClass.prototype;
            chartProto.callbacks.push(onChartCallback);
            addEvent(ChartClass, "afterAddSeries", onChartAfterAddSeries);
            addEvent(ChartClass, "afterSetChartSize", onChartAfterSetChartSize);
            addEvent(ChartClass, "afterUpdate", onChartAfterUpdate);
            addEvent(ChartClass, "beforeRender", onChartBeforeRender);
            addEvent(ChartClass, "beforeShowResetZoom", onChartBeforeShowResetZoom);
            addEvent(ChartClass, "update", onChartUpdate);
          }
          if (composedClasses.indexOf(SeriesClass) === -1) {
            composedClasses.push(SeriesClass);
            addEvent(SeriesClass, "afterUpdate", onSeriesAfterUpdate);
          }
          if (composedClasses.indexOf(getRendererType) === -1) {
            composedClasses.push(getRendererType);
            extend(getRendererType().prototype.symbols, NavigatorSymbols);
          }
          if (composedClasses.indexOf(setOptions) === -1) {
            composedClasses.push(setOptions);
            extend(defaultOptions, { navigator: NavigatorDefaults });
          }
        }
        function onChartAfterAddSeries() {
          if (this.navigator) {
            this.navigator.setBaseSeries(null, false);
          }
        }
        function onChartAfterSetChartSize() {
          var legend = this.legend, navigator = this.navigator;
          var scrollbarHeight, legendOptions, xAxis, yAxis;
          if (navigator) {
            legendOptions = legend && legend.options;
            xAxis = navigator.xAxis;
            yAxis = navigator.yAxis;
            scrollbarHeight = navigator.scrollbarHeight;
            if (this.inverted) {
              navigator.left = navigator.opposite ? this.chartWidth - scrollbarHeight - navigator.height : this.spacing[3] + scrollbarHeight;
              navigator.top = this.plotTop + scrollbarHeight;
            } else {
              navigator.left = pick(xAxis.left, this.plotLeft + scrollbarHeight);
              navigator.top = navigator.navigatorOptions.top || this.chartHeight - navigator.height - scrollbarHeight - this.spacing[2] - (this.rangeSelector && this.extraBottomMargin ? this.rangeSelector.getHeight() : 0) - (legendOptions && legendOptions.verticalAlign === "bottom" && legendOptions.layout !== "proximate" && // #13392
              legendOptions.enabled && !legendOptions.floating ? legend.legendHeight + pick(legendOptions.margin, 10) : 0) - (this.titleOffset ? this.titleOffset[2] : 0);
            }
            if (xAxis && yAxis) {
              if (this.inverted) {
                xAxis.options.left = yAxis.options.left = navigator.left;
              } else {
                xAxis.options.top = yAxis.options.top = navigator.top;
              }
              xAxis.setAxisSize();
              yAxis.setAxisSize();
            }
          }
        }
        function onChartAfterUpdate(event) {
          if (!this.navigator && !this.scroller && (this.options.navigator.enabled || this.options.scrollbar.enabled)) {
            this.scroller = this.navigator = new NavigatorConstructor(this);
            if (pick(event.redraw, true)) {
              this.redraw(event.animation);
            }
          }
        }
        function onChartBeforeRender() {
          var options = this.options;
          if (options.navigator.enabled || options.scrollbar.enabled) {
            this.scroller = this.navigator = new NavigatorConstructor(this);
          }
        }
        function onChartBeforeShowResetZoom() {
          var chartOptions = this.options, navigator = chartOptions.navigator, rangeSelector = chartOptions.rangeSelector;
          if ((navigator && navigator.enabled || rangeSelector && rangeSelector.enabled) && (!isTouchDevice && chartOptions.chart.zooming.type === "x" || isTouchDevice && chartOptions.chart.zooming.pinchType === "x")) {
            return false;
          }
        }
        function onChartCallback(chart) {
          var navigator = chart.navigator;
          if (navigator && chart.xAxis[0]) {
            var extremes = chart.xAxis[0].getExtremes();
            navigator.render(extremes.min, extremes.max);
          }
        }
        function onChartUpdate(e) {
          var navigatorOptions = e.options.navigator || {}, scrollbarOptions = e.options.scrollbar || {};
          if (!this.navigator && !this.scroller && (navigatorOptions.enabled || scrollbarOptions.enabled)) {
            merge(true, this.options.navigator, navigatorOptions);
            merge(true, this.options.scrollbar, scrollbarOptions);
            delete e.options.navigator;
            delete e.options.scrollbar;
          }
        }
        function onSeriesAfterUpdate() {
          if (this.chart.navigator && !this.options.isInternal) {
            this.chart.navigator.setBaseSeries(null, false);
          }
        }
        var NavigatorComposition = {
          compose
        };
        return NavigatorComposition;
      });
      _registerModule(_modules, "Core/Axis/ScrollbarAxis.js", [_modules["Core/Utilities.js"]], function(U) {
        var addEvent = U.addEvent, defined = U.defined, pick = U.pick;
        var ScrollbarAxis = (
          /** @class */
          (function() {
            function ScrollbarAxis2() {
            }
            ScrollbarAxis2.compose = function(AxisClass, ScrollbarClass) {
              if (ScrollbarAxis2.composed.indexOf(AxisClass) === -1) {
                ScrollbarAxis2.composed.push(AxisClass);
              } else {
                return AxisClass;
              }
              var getExtremes = function(axis) {
                var axisMin = pick(
                  axis.options && axis.options.min,
                  axis.min
                );
                var axisMax = pick(
                  axis.options && axis.options.max,
                  axis.max
                );
                return {
                  axisMin,
                  axisMax,
                  scrollMin: defined(axis.dataMin) ? Math.min(axisMin, axis.min, axis.dataMin, pick(axis.threshold, Infinity)) : axisMin,
                  scrollMax: defined(axis.dataMax) ? Math.max(axisMax, axis.max, axis.dataMax, pick(axis.threshold, -Infinity)) : axisMax
                };
              };
              addEvent(AxisClass, "afterInit", function() {
                var axis = this;
                if (axis.options && axis.options.scrollbar && axis.options.scrollbar.enabled) {
                  axis.options.scrollbar.vertical = !axis.horiz;
                  axis.options.startOnTick = axis.options.endOnTick = false;
                  axis.scrollbar = new ScrollbarClass(axis.chart.renderer, axis.options.scrollbar, axis.chart);
                  addEvent(axis.scrollbar, "changed", function(e) {
                    var _a = getExtremes(axis), axisMin = _a.axisMin, axisMax = _a.axisMax, unitedMin = _a.scrollMin, unitedMax = _a.scrollMax, range = unitedMax - unitedMin, to, from;
                    if (!defined(axisMin) || !defined(axisMax)) {
                      return;
                    }
                    if (axis.horiz && !axis.reversed || !axis.horiz && axis.reversed) {
                      to = unitedMin + range * this.to;
                      from = unitedMin + range * this.from;
                    } else {
                      to = unitedMin + range * (1 - this.from);
                      from = unitedMin + range * (1 - this.to);
                    }
                    if (this.shouldUpdateExtremes(e.DOMType)) {
                      axis.setExtremes(from, to, true, e.DOMType !== "mousemove" && e.DOMType !== "touchmove", e);
                    } else {
                      this.setRange(this.from, this.to);
                    }
                  });
                }
              });
              addEvent(AxisClass, "afterRender", function() {
                var axis = this, _a = getExtremes(axis), scrollMin = _a.scrollMin, scrollMax = _a.scrollMax, scrollbar = axis.scrollbar, offset = axis.axisTitleMargin + (axis.titleOffset || 0), scrollbarsOffsets = axis.chart.scrollbarsOffsets, axisMargin = axis.options.margin || 0, offsetsIndex, from, to;
                if (scrollbar) {
                  if (axis.horiz) {
                    if (!axis.opposite) {
                      scrollbarsOffsets[1] += offset;
                    }
                    scrollbar.position(axis.left, axis.top + axis.height + 2 + scrollbarsOffsets[1] - (axis.opposite ? axisMargin : 0), axis.width, axis.height);
                    if (!axis.opposite) {
                      scrollbarsOffsets[1] += axisMargin;
                    }
                    offsetsIndex = 1;
                  } else {
                    if (axis.opposite) {
                      scrollbarsOffsets[0] += offset;
                    }
                    var xPosition = void 0;
                    if (!scrollbar.options.opposite) {
                      xPosition = axis.opposite ? 0 : axisMargin;
                    } else {
                      xPosition = axis.left + axis.width + 2 + scrollbarsOffsets[0] - (axis.opposite ? 0 : axisMargin);
                    }
                    scrollbar.position(xPosition, axis.top, axis.width, axis.height);
                    if (axis.opposite) {
                      scrollbarsOffsets[0] += axisMargin;
                    }
                    offsetsIndex = 0;
                  }
                  scrollbarsOffsets[offsetsIndex] += scrollbar.size + scrollbar.options.margin;
                  if (isNaN(scrollMin) || isNaN(scrollMax) || !defined(axis.min) || !defined(axis.max) || axis.min === axis.max) {
                    scrollbar.setRange(0, 1);
                  } else {
                    from = (axis.min - scrollMin) / (scrollMax - scrollMin);
                    to = (axis.max - scrollMin) / (scrollMax - scrollMin);
                    if (axis.horiz && !axis.reversed || !axis.horiz && axis.reversed) {
                      scrollbar.setRange(from, to);
                    } else {
                      scrollbar.setRange(1 - to, 1 - from);
                    }
                  }
                }
              });
              addEvent(AxisClass, "afterGetOffset", function() {
                var axis = this, opposite = axis.scrollbar && !axis.scrollbar.options.opposite, index = axis.horiz ? 2 : opposite ? 3 : 1, scrollbar = axis.scrollbar;
                if (scrollbar) {
                  axis.chart.scrollbarsOffsets = [0, 0];
                  axis.chart.axisOffset[index] += scrollbar.size + scrollbar.options.margin;
                }
              });
              return AxisClass;
            };
            ScrollbarAxis2.composed = [];
            return ScrollbarAxis2;
          })()
        );
        return ScrollbarAxis;
      });
      _registerModule(_modules, "Stock/Scrollbar/ScrollbarDefaults.js", [_modules["Core/Globals.js"]], function(H) {
        var isTouchDevice = H.isTouchDevice;
        var ScrollbarDefaults = {
          /**
           * The height of the scrollbar. The height also applies to the width
           * of the scroll arrows so that they are always squares. Defaults to
           * 20 for touch devices and 14 for mouse devices.
           *
           * @sample stock/scrollbar/height/
           *         A 30px scrollbar
           *
           * @type    {number}
           * @default 20/14
           */
          height: isTouchDevice ? 20 : 14,
          /**
           * The border rounding radius of the bar.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           */
          barBorderRadius: 0,
          /**
           * The corner radius of the scrollbar buttons.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           */
          buttonBorderRadius: 0,
          /**
               * Enable or disable the scrollbar.
               *
               * @sample stock/scrollbar/enabled/
               *         Disable the scrollbar,
          only use navigator
               *
               * @type      {boolean}
               * @default   true
               * @apioption scrollbar.enabled
               */
          /**
           * Whether to redraw the main chart as the scrollbar or the navigator
           * zoomed window is moved. Defaults to `true` for modern browsers and
           * `false` for legacy IE browsers as well as mobile devices.
           *
           * @sample stock/scrollbar/liveredraw
           *         Setting live redraw to false
           *
           * @type  {boolean}
           * @since 1.3
           */
          liveRedraw: void 0,
          /**
           * The margin between the scrollbar and its axis when the scrollbar is
           * applied directly to an axis.
           */
          margin: 10,
          /**
           * The minimum width of the scrollbar.
           *
           * @since 1.2.5
           */
          minWidth: 6,
          /** @ignore-option */
          opposite: true,
          /**
           * Whether to show or hide the scrollbar when the scrolled content is
           * zoomed out to it full extent.
           *
           * @type      {boolean}
           * @default   true
           * @apioption scrollbar.showFull
           */
          step: 0.2,
          /**
           * The z index of the scrollbar group.
           */
          zIndex: 3,
          /**
           * The background color of the scrollbar itself.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           *
           * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           */
          barBackgroundColor: "#cccccc",
          /**
           * The width of the bar's border.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           */
          barBorderWidth: 1,
          /**
           * The color of the scrollbar's border.
           *
           * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           */
          barBorderColor: "#cccccc",
          /**
           * The color of the small arrow inside the scrollbar buttons.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           *
           * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           */
          buttonArrowColor: "#333333",
          /**
           * The color of scrollbar buttons.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           *
           * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           */
          buttonBackgroundColor: "#e6e6e6",
          /**
           * The color of the border of the scrollbar buttons.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           *
           * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           */
          buttonBorderColor: "#cccccc",
          /**
           * The border width of the scrollbar buttons.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           */
          buttonBorderWidth: 1,
          /**
           * The color of the small rifles in the middle of the scrollbar.
           *
           * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           */
          rifleColor: "#333333",
          /**
           * The color of the track background.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           *
           * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           */
          trackBackgroundColor: "#f2f2f2",
          /**
           * The color of the border of the scrollbar track.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           *
           * @type {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           */
          trackBorderColor: "#f2f2f2",
          /**
           * The corner radius of the border of the scrollbar track.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           *
           * @type      {number}
           * @default   0
           * @apioption scrollbar.trackBorderRadius
           */
          /**
           * The width of the border of the scrollbar track.
           *
           * @sample stock/scrollbar/style/
           *         Scrollbar styling
           */
          trackBorderWidth: 1
        };
        return ScrollbarDefaults;
      });
      _registerModule(_modules, "Stock/Scrollbar/Scrollbar.js", [_modules["Core/Defaults.js"], _modules["Core/Globals.js"], _modules["Core/Axis/ScrollbarAxis.js"], _modules["Stock/Scrollbar/ScrollbarDefaults.js"], _modules["Core/Utilities.js"]], function(D, H, ScrollbarAxis, ScrollbarDefaults, U) {
        var defaultOptions = D.defaultOptions;
        var addEvent = U.addEvent, correctFloat = U.correctFloat, defined = U.defined, destroyObjectProperties = U.destroyObjectProperties, fireEvent = U.fireEvent, merge = U.merge, pick = U.pick, removeEvent = U.removeEvent;
        var Scrollbar = (
          /** @class */
          (function() {
            function Scrollbar2(renderer, options, chart) {
              this._events = [];
              this.chart = void 0;
              this.chartX = 0;
              this.chartY = 0;
              this.from = 0;
              this.group = void 0;
              this.options = void 0;
              this.renderer = void 0;
              this.scrollbar = void 0;
              this.scrollbarButtons = [];
              this.scrollbarGroup = void 0;
              this.scrollbarLeft = 0;
              this.scrollbarRifles = void 0;
              this.scrollbarStrokeWidth = 1;
              this.scrollbarTop = 0;
              this.size = 0;
              this.to = 0;
              this.track = void 0;
              this.trackBorderWidth = 1;
              this.userOptions = void 0;
              this.x = 0;
              this.y = 0;
              this.init(renderer, options, chart);
            }
            Scrollbar2.compose = function(AxisClass) {
              ScrollbarAxis.compose(AxisClass, Scrollbar2);
            };
            Scrollbar2.swapXY = function(path, vertical) {
              if (vertical) {
                path.forEach(function(seg) {
                  var len = seg.length;
                  var temp;
                  for (var i = 0; i < len; i += 2) {
                    temp = seg[i + 1];
                    if (typeof temp === "number") {
                      seg[i + 1] = seg[i + 2];
                      seg[i + 2] = temp;
                    }
                  }
                });
              }
              return path;
            };
            Scrollbar2.prototype.addEvents = function() {
              var buttonsOrder = this.options.inverted ? [1, 0] : [0, 1], buttons = this.scrollbarButtons, bar = this.scrollbarGroup.element, track = this.track.element, mouseDownHandler = this.mouseDownHandler.bind(this), mouseMoveHandler = this.mouseMoveHandler.bind(this), mouseUpHandler = this.mouseUpHandler.bind(this);
              var _events = [
                [
                  buttons[buttonsOrder[0]].element,
                  "click",
                  this.buttonToMinClick.bind(this)
                ],
                [
                  buttons[buttonsOrder[1]].element,
                  "click",
                  this.buttonToMaxClick.bind(this)
                ],
                [
                  track,
                  "click",
                  this.trackClick.bind(this)
                ],
                [
                  bar,
                  "mousedown",
                  mouseDownHandler
                ],
                [
                  bar.ownerDocument,
                  "mousemove",
                  mouseMoveHandler
                ],
                [
                  bar.ownerDocument,
                  "mouseup",
                  mouseUpHandler
                ]
              ];
              if (H.hasTouch) {
                _events.push([bar, "touchstart", mouseDownHandler], [bar.ownerDocument, "touchmove", mouseMoveHandler], [bar.ownerDocument, "touchend", mouseUpHandler]);
              }
              _events.forEach(function(args) {
                addEvent.apply(null, args);
              });
              this._events = _events;
            };
            Scrollbar2.prototype.buttonToMaxClick = function(e) {
              var scroller = this;
              var range = (scroller.to - scroller.from) * pick(scroller.options.step, 0.2);
              scroller.updatePosition(scroller.from + range, scroller.to + range);
              fireEvent(scroller, "changed", {
                from: scroller.from,
                to: scroller.to,
                trigger: "scrollbar",
                DOMEvent: e
              });
            };
            Scrollbar2.prototype.buttonToMinClick = function(e) {
              var scroller = this;
              var range = correctFloat(scroller.to - scroller.from) * pick(scroller.options.step, 0.2);
              scroller.updatePosition(correctFloat(scroller.from - range), correctFloat(scroller.to - range));
              fireEvent(scroller, "changed", {
                from: scroller.from,
                to: scroller.to,
                trigger: "scrollbar",
                DOMEvent: e
              });
            };
            Scrollbar2.prototype.cursorToScrollbarPosition = function(normalizedEvent) {
              var scroller = this, options = scroller.options, minWidthDifference = options.minWidth > scroller.calculatedWidth ? options.minWidth : 0;
              return {
                chartX: (normalizedEvent.chartX - scroller.x - scroller.xOffset) / (scroller.barWidth - minWidthDifference),
                chartY: (normalizedEvent.chartY - scroller.y - scroller.yOffset) / (scroller.barWidth - minWidthDifference)
              };
            };
            Scrollbar2.prototype.destroy = function() {
              var scroller = this, navigator = scroller.chart.scroller;
              scroller.removeEvents();
              [
                "track",
                "scrollbarRifles",
                "scrollbar",
                "scrollbarGroup",
                "group"
              ].forEach(function(prop) {
                if (scroller[prop] && scroller[prop].destroy) {
                  scroller[prop] = scroller[prop].destroy();
                }
              });
              if (navigator && scroller === navigator.scrollbar) {
                navigator.scrollbar = null;
                destroyObjectProperties(navigator.scrollbarButtons);
              }
            };
            Scrollbar2.prototype.drawScrollbarButton = function(index) {
              var scroller = this, renderer = scroller.renderer, scrollbarButtons = scroller.scrollbarButtons, options = scroller.options, size = scroller.size, group = renderer.g().add(scroller.group);
              var tempElem;
              scrollbarButtons.push(group);
              tempElem = renderer.rect().addClass("highcharts-scrollbar-button").add(group);
              if (!scroller.chart.styledMode) {
                tempElem.attr({
                  stroke: options.buttonBorderColor,
                  "stroke-width": options.buttonBorderWidth,
                  fill: options.buttonBackgroundColor
                });
              }
              tempElem.attr(tempElem.crisp({
                x: -0.5,
                y: -0.5,
                width: size + 1,
                height: size + 1,
                r: options.buttonBorderRadius
              }, tempElem.strokeWidth()));
              tempElem = renderer.path(Scrollbar2.swapXY([[
                "M",
                size / 2 + (index ? -1 : 1),
                size / 2 - 3
              ], [
                "L",
                size / 2 + (index ? -1 : 1),
                size / 2 + 3
              ], [
                "L",
                size / 2 + (index ? 2 : -2),
                size / 2
              ]], options.vertical)).addClass("highcharts-scrollbar-arrow").add(scrollbarButtons[index]);
              if (!scroller.chart.styledMode) {
                tempElem.attr({
                  fill: options.buttonArrowColor
                });
              }
            };
            Scrollbar2.prototype.init = function(renderer, options, chart) {
              var scroller = this;
              scroller.scrollbarButtons = [];
              scroller.renderer = renderer;
              scroller.userOptions = options;
              scroller.options = merge(ScrollbarDefaults, defaultOptions.scrollbar, options);
              scroller.chart = chart;
              scroller.size = pick(scroller.options.size, scroller.options.height);
              if (options.enabled) {
                scroller.render();
                scroller.addEvents();
              }
            };
            Scrollbar2.prototype.mouseDownHandler = function(e) {
              var scroller = this, normalizedEvent = scroller.chart.pointer.normalize(e), mousePosition = scroller.cursorToScrollbarPosition(normalizedEvent);
              scroller.chartX = mousePosition.chartX;
              scroller.chartY = mousePosition.chartY;
              scroller.initPositions = [scroller.from, scroller.to];
              scroller.grabbedCenter = true;
            };
            Scrollbar2.prototype.mouseMoveHandler = function(e) {
              var scroller = this, normalizedEvent = scroller.chart.pointer.normalize(e), options = scroller.options, direction = options.vertical ? "chartY" : "chartX", initPositions = scroller.initPositions || [];
              var scrollPosition, chartPosition, change;
              if (scroller.grabbedCenter && // #4696, scrollbar failed on Android
              (!e.touches || e.touches[0][direction] !== 0)) {
                chartPosition = scroller.cursorToScrollbarPosition(normalizedEvent)[direction];
                scrollPosition = scroller[direction];
                change = chartPosition - scrollPosition;
                scroller.hasDragged = true;
                scroller.updatePosition(initPositions[0] + change, initPositions[1] + change);
                if (scroller.hasDragged) {
                  fireEvent(scroller, "changed", {
                    from: scroller.from,
                    to: scroller.to,
                    trigger: "scrollbar",
                    DOMType: e.type,
                    DOMEvent: e
                  });
                }
              }
            };
            Scrollbar2.prototype.mouseUpHandler = function(e) {
              var scroller = this;
              if (scroller.hasDragged) {
                fireEvent(scroller, "changed", {
                  from: scroller.from,
                  to: scroller.to,
                  trigger: "scrollbar",
                  DOMType: e.type,
                  DOMEvent: e
                });
              }
              scroller.grabbedCenter = scroller.hasDragged = scroller.chartX = scroller.chartY = null;
            };
            Scrollbar2.prototype.position = function(x, y, width, height) {
              var scroller = this, options = scroller.options, vertical = options.vertical, method = scroller.rendered ? "animate" : "attr";
              var xOffset = height, yOffset = 0;
              scroller.group.show();
              scroller.x = x;
              scroller.y = y + this.trackBorderWidth;
              scroller.width = width;
              scroller.height = height;
              scroller.xOffset = xOffset;
              scroller.yOffset = yOffset;
              if (vertical) {
                scroller.width = scroller.yOffset = width = yOffset = scroller.size;
                scroller.xOffset = xOffset = 0;
                scroller.barWidth = height - width * 2;
                scroller.x = x = x + scroller.options.margin;
              } else {
                scroller.height = scroller.xOffset = height = xOffset = scroller.size;
                scroller.barWidth = width - height * 2;
                scroller.y = scroller.y + scroller.options.margin;
              }
              scroller.group[method]({
                translateX: x,
                translateY: scroller.y
              });
              scroller.track[method]({
                width,
                height
              });
              scroller.scrollbarButtons[1][method]({
                translateX: vertical ? 0 : width - xOffset,
                translateY: vertical ? height - yOffset : 0
              });
            };
            Scrollbar2.prototype.removeEvents = function() {
              this._events.forEach(function(args) {
                removeEvent.apply(null, args);
              });
              this._events.length = 0;
            };
            Scrollbar2.prototype.render = function() {
              var scroller = this, renderer = scroller.renderer, options = scroller.options, size = scroller.size, styledMode = scroller.chart.styledMode, group = renderer.g("scrollbar").attr({
                zIndex: options.zIndex
              }).hide().add();
              scroller.group = group;
              scroller.track = renderer.rect().addClass("highcharts-scrollbar-track").attr({
                x: 0,
                r: options.trackBorderRadius || 0,
                height: size,
                width: size
              }).add(group);
              if (!styledMode) {
                scroller.track.attr({
                  fill: options.trackBackgroundColor,
                  stroke: options.trackBorderColor,
                  "stroke-width": options.trackBorderWidth
                });
              }
              scroller.trackBorderWidth = scroller.track.strokeWidth();
              scroller.track.attr({
                y: -this.trackBorderWidth % 2 / 2
              });
              scroller.scrollbarGroup = renderer.g().add(group);
              scroller.scrollbar = renderer.rect().addClass("highcharts-scrollbar-thumb").attr({
                height: size,
                width: size,
                r: options.barBorderRadius || 0
              }).add(scroller.scrollbarGroup);
              scroller.scrollbarRifles = renderer.path(Scrollbar2.swapXY([
                ["M", -3, size / 4],
                ["L", -3, 2 * size / 3],
                ["M", 0, size / 4],
                ["L", 0, 2 * size / 3],
                ["M", 3, size / 4],
                ["L", 3, 2 * size / 3]
              ], options.vertical)).addClass("highcharts-scrollbar-rifles").add(scroller.scrollbarGroup);
              if (!styledMode) {
                scroller.scrollbar.attr({
                  fill: options.barBackgroundColor,
                  stroke: options.barBorderColor,
                  "stroke-width": options.barBorderWidth
                });
                scroller.scrollbarRifles.attr({
                  stroke: options.rifleColor,
                  "stroke-width": 1
                });
              }
              scroller.scrollbarStrokeWidth = scroller.scrollbar.strokeWidth();
              scroller.scrollbarGroup.translate(-scroller.scrollbarStrokeWidth % 2 / 2, -scroller.scrollbarStrokeWidth % 2 / 2);
              scroller.drawScrollbarButton(0);
              scroller.drawScrollbarButton(1);
            };
            Scrollbar2.prototype.setRange = function(from, to) {
              var scroller = this, options = scroller.options, vertical = options.vertical, minWidth = options.minWidth, fullWidth = scroller.barWidth, method = this.rendered && !this.hasDragged && !(this.chart.navigator && this.chart.navigator.hasDragged) ? "animate" : "attr";
              if (!defined(fullWidth)) {
                return;
              }
              var toPX = fullWidth * Math.min(to, 1);
              var fromPX, newSize;
              from = Math.max(from, 0);
              fromPX = Math.ceil(fullWidth * from);
              scroller.calculatedWidth = newSize = correctFloat(toPX - fromPX);
              if (newSize < minWidth) {
                fromPX = (fullWidth - minWidth + newSize) * from;
                newSize = minWidth;
              }
              var newPos = Math.floor(fromPX + scroller.xOffset + scroller.yOffset);
              var newRiflesPos = newSize / 2 - 0.5;
              scroller.from = from;
              scroller.to = to;
              if (!vertical) {
                scroller.scrollbarGroup[method]({
                  translateX: newPos
                });
                scroller.scrollbar[method]({
                  width: newSize
                });
                scroller.scrollbarRifles[method]({
                  translateX: newRiflesPos
                });
                scroller.scrollbarLeft = newPos;
                scroller.scrollbarTop = 0;
              } else {
                scroller.scrollbarGroup[method]({
                  translateY: newPos
                });
                scroller.scrollbar[method]({
                  height: newSize
                });
                scroller.scrollbarRifles[method]({
                  translateY: newRiflesPos
                });
                scroller.scrollbarTop = newPos;
                scroller.scrollbarLeft = 0;
              }
              if (newSize <= 12) {
                scroller.scrollbarRifles.hide();
              } else {
                scroller.scrollbarRifles.show();
              }
              if (options.showFull === false) {
                if (from <= 0 && to >= 1) {
                  scroller.group.hide();
                } else {
                  scroller.group.show();
                }
              }
              scroller.rendered = true;
            };
            Scrollbar2.prototype.shouldUpdateExtremes = function(eventType) {
              return pick(this.options.liveRedraw, H.svg && !H.isTouchDevice && !this.chart.boosted) || // Mouseup always should change extremes
              eventType === "mouseup" || eventType === "touchend" || // Internal events
              !defined(eventType);
            };
            Scrollbar2.prototype.trackClick = function(e) {
              var scroller = this;
              var normalizedEvent = scroller.chart.pointer.normalize(e), range = scroller.to - scroller.from, top = scroller.y + scroller.scrollbarTop, left = scroller.x + scroller.scrollbarLeft;
              if (scroller.options.vertical && normalizedEvent.chartY > top || !scroller.options.vertical && normalizedEvent.chartX > left) {
                scroller.updatePosition(scroller.from + range, scroller.to + range);
              } else {
                scroller.updatePosition(scroller.from - range, scroller.to - range);
              }
              fireEvent(scroller, "changed", {
                from: scroller.from,
                to: scroller.to,
                trigger: "scrollbar",
                DOMEvent: e
              });
            };
            Scrollbar2.prototype.update = function(options) {
              this.destroy();
              this.init(this.chart.renderer, merge(true, this.options, options), this.chart);
            };
            Scrollbar2.prototype.updatePosition = function(from, to) {
              if (to > 1) {
                from = correctFloat(1 - correctFloat(to - from));
                to = 1;
              }
              if (from < 0) {
                to = correctFloat(to - from);
                from = 0;
              }
              this.from = from;
              this.to = to;
            };
            Scrollbar2.defaultOptions = ScrollbarDefaults;
            return Scrollbar2;
          })()
        );
        defaultOptions.scrollbar = merge(true, Scrollbar.defaultOptions, defaultOptions.scrollbar);
        return Scrollbar;
      });
      _registerModule(_modules, "Stock/Navigator/Navigator.js", [_modules["Core/Axis/Axis.js"], _modules["Core/Defaults.js"], _modules["Core/Globals.js"], _modules["Core/Axis/NavigatorAxisComposition.js"], _modules["Stock/Navigator/NavigatorComposition.js"], _modules["Stock/Scrollbar/Scrollbar.js"], _modules["Core/Utilities.js"]], function(Axis, D, H, NavigatorAxisAdditions, NavigatorComposition, Scrollbar, U) {
        var defaultOptions = D.defaultOptions;
        var hasTouch = H.hasTouch, isTouchDevice = H.isTouchDevice;
        var addEvent = U.addEvent, clamp = U.clamp, correctFloat = U.correctFloat, defined = U.defined, destroyObjectProperties = U.destroyObjectProperties, erase = U.erase, extend = U.extend, find = U.find, isArray = U.isArray, isNumber = U.isNumber, merge = U.merge, pick = U.pick, removeEvent = U.removeEvent, splat = U.splat;
        function numExt(extreme) {
          var args = [];
          for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
          }
          var numbers = [].filter.call(
            args,
            isNumber
          );
          if (numbers.length) {
            return Math[extreme].apply(0, numbers);
          }
        }
        var Navigator = (
          /** @class */
          (function() {
            function Navigator2(chart) {
              this.baseSeries = void 0;
              this.chart = void 0;
              this.handles = void 0;
              this.height = void 0;
              this.left = void 0;
              this.navigatorEnabled = void 0;
              this.navigatorGroup = void 0;
              this.navigatorOptions = void 0;
              this.navigatorSeries = void 0;
              this.navigatorSize = void 0;
              this.opposite = void 0;
              this.outline = void 0;
              this.outlineHeight = void 0;
              this.range = void 0;
              this.rendered = void 0;
              this.shades = void 0;
              this.size = void 0;
              this.top = void 0;
              this.xAxis = void 0;
              this.yAxis = void 0;
              this.zoomedMax = void 0;
              this.zoomedMin = void 0;
              this.init(chart);
            }
            Navigator2.compose = function(AxisClass, ChartClass, SeriesClass) {
              NavigatorComposition.compose(AxisClass, ChartClass, Navigator2, SeriesClass);
            };
            Navigator2.prototype.drawHandle = function(x, index, inverted, verb) {
              var navigator = this, height = navigator.navigatorOptions.handles.height;
              navigator.handles[index][verb](inverted ? {
                translateX: Math.round(navigator.left + navigator.height / 2),
                translateY: Math.round(navigator.top + parseInt(x, 10) + 0.5 - height)
              } : {
                translateX: Math.round(navigator.left + parseInt(x, 10)),
                translateY: Math.round(navigator.top + navigator.height / 2 - height / 2 - 1)
              });
            };
            Navigator2.prototype.drawOutline = function(zoomedMin, zoomedMax, inverted, verb) {
              var navigator = this, maskInside = navigator.navigatorOptions.maskInside, outlineWidth = navigator.outline.strokeWidth(), halfOutline = outlineWidth / 2, outlineCorrection = outlineWidth % 2 / 2, outlineHeight = navigator.outlineHeight, scrollbarHeight = navigator.scrollbarHeight || 0, navigatorSize = navigator.size;
              var left = navigator.left - scrollbarHeight, navigatorTop = navigator.top, verticalMin, path;
              if (inverted) {
                left -= halfOutline;
                verticalMin = navigatorTop + zoomedMax + outlineCorrection;
                zoomedMax = navigatorTop + zoomedMin + outlineCorrection;
                path = [
                  [
                    "M",
                    left + outlineHeight,
                    navigatorTop - scrollbarHeight - outlineCorrection
                  ],
                  // top right of zoomed range
                  ["L", left + outlineHeight, verticalMin],
                  ["L", left, verticalMin],
                  ["L", left, zoomedMax],
                  ["L", left + outlineHeight, zoomedMax],
                  [
                    "L",
                    left + outlineHeight,
                    navigatorTop + navigatorSize + scrollbarHeight
                  ]
                ];
                if (maskInside) {
                  path.push(
                    // upper left of zoomed range
                    ["M", left + outlineHeight, verticalMin - halfOutline],
                    // upper right of z.r.
                    [
                      "L",
                      left + outlineHeight,
                      zoomedMax + halfOutline
                    ]
                  );
                }
              } else {
                zoomedMin += left + scrollbarHeight - outlineCorrection;
                zoomedMax += left + scrollbarHeight - outlineCorrection;
                navigatorTop += halfOutline;
                path = [
                  // left
                  ["M", left, navigatorTop],
                  // upper left of zoomed range
                  ["L", zoomedMin, navigatorTop],
                  // lower left of z.r.
                  ["L", zoomedMin, navigatorTop + outlineHeight],
                  // lower right of z.r.
                  ["L", zoomedMax, navigatorTop + outlineHeight],
                  // upper right of z.r.
                  ["L", zoomedMax, navigatorTop],
                  // right
                  ["L", left + navigatorSize + scrollbarHeight * 2, navigatorTop]
                ];
                if (maskInside) {
                  path.push(
                    // upper left of zoomed range
                    ["M", zoomedMin - halfOutline, navigatorTop],
                    // upper right of z.r.
                    ["L", zoomedMax + halfOutline, navigatorTop]
                  );
                }
              }
              navigator.outline[verb]({
                d: path
              });
            };
            Navigator2.prototype.drawMasks = function(zoomedMin, zoomedMax, inverted, verb) {
              var navigator = this, left = navigator.left, top = navigator.top, navigatorHeight = navigator.height;
              var height, width, x, y;
              if (inverted) {
                x = [left, left, left];
                y = [top, top + zoomedMin, top + zoomedMax];
                width = [navigatorHeight, navigatorHeight, navigatorHeight];
                height = [
                  zoomedMin,
                  zoomedMax - zoomedMin,
                  navigator.size - zoomedMax
                ];
              } else {
                x = [left, left + zoomedMin, left + zoomedMax];
                y = [top, top, top];
                width = [
                  zoomedMin,
                  zoomedMax - zoomedMin,
                  navigator.size - zoomedMax
                ];
                height = [navigatorHeight, navigatorHeight, navigatorHeight];
              }
              navigator.shades.forEach(function(shade, i) {
                shade[verb]({
                  x: x[i],
                  y: y[i],
                  width: width[i],
                  height: height[i]
                });
              });
            };
            Navigator2.prototype.renderElements = function() {
              var navigator = this, navigatorOptions = navigator.navigatorOptions, maskInside = navigatorOptions.maskInside, chart = navigator.chart, inverted = chart.inverted, renderer = chart.renderer, mouseCursor = {
                cursor: inverted ? "ns-resize" : "ew-resize"
              }, navigatorGroup = navigator.navigatorGroup = renderer.g("navigator").attr({
                zIndex: 8,
                visibility: "hidden"
              }).add();
              [
                !maskInside,
                maskInside,
                !maskInside
              ].forEach(function(hasMask, index) {
                var shade = renderer.rect().addClass("highcharts-navigator-mask" + (index === 1 ? "-inside" : "-outside")).add(navigatorGroup);
                if (!chart.styledMode) {
                  shade.attr({
                    fill: hasMask ? navigatorOptions.maskFill : "rgba(0,0,0,0)"
                  });
                  if (index === 1) {
                    shade.css(mouseCursor);
                  }
                }
                navigator.shades[index] = shade;
              });
              navigator.outline = renderer.path().addClass("highcharts-navigator-outline").add(navigatorGroup);
              if (!chart.styledMode) {
                navigator.outline.attr({
                  "stroke-width": navigatorOptions.outlineWidth,
                  stroke: navigatorOptions.outlineColor
                });
              }
              if (navigatorOptions.handles && navigatorOptions.handles.enabled) {
                var handlesOptions_1 = navigatorOptions.handles, height_1 = handlesOptions_1.height, width_1 = handlesOptions_1.width;
                [0, 1].forEach(function(index) {
                  navigator.handles[index] = renderer.symbol(handlesOptions_1.symbols[index], -width_1 / 2 - 1, 0, width_1, height_1, handlesOptions_1);
                  if (chart.inverted) {
                    navigator.handles[index].attr({
                      rotation: 90,
                      rotationOriginX: Math.floor(-width_1 / 2),
                      rotationOriginY: (height_1 + width_1) / 2
                    });
                  }
                  navigator.handles[index].attr({ zIndex: 7 - index }).addClass("highcharts-navigator-handle highcharts-navigator-handle-" + ["left", "right"][index]).add(navigatorGroup);
                  if (!chart.styledMode) {
                    navigator.handles[index].attr({
                      fill: handlesOptions_1.backgroundColor,
                      stroke: handlesOptions_1.borderColor,
                      "stroke-width": handlesOptions_1.lineWidth
                    }).css(mouseCursor);
                  }
                });
              }
            };
            Navigator2.prototype.update = function(options) {
              (this.series || []).forEach(function(series) {
                if (series.baseSeries) {
                  delete series.baseSeries.navigatorSeries;
                }
              });
              this.destroy();
              var chartOptions = this.chart.options;
              merge(true, chartOptions.navigator, options);
              this.init(this.chart);
            };
            Navigator2.prototype.render = function(min, max, pxMin, pxMax) {
              var navigator = this, chart = navigator.chart, xAxis = navigator.xAxis, pointRange = xAxis.pointRange || 0, scrollbarXAxis = xAxis.navigatorAxis.fake ? chart.xAxis[0] : xAxis, navigatorEnabled = navigator.navigatorEnabled, rendered = navigator.rendered, inverted = chart.inverted, minRange = chart.xAxis[0].minRange, maxRange = chart.xAxis[0].options.maxRange;
              var navigatorWidth, scrollbarLeft, scrollbarTop, scrollbarHeight = navigator.scrollbarHeight, navigatorSize, verb;
              if (this.hasDragged && !defined(pxMin)) {
                return;
              }
              min = correctFloat(min - pointRange / 2);
              max = correctFloat(max + pointRange / 2);
              if (!isNumber(min) || !isNumber(max)) {
                if (rendered) {
                  pxMin = 0;
                  pxMax = pick(xAxis.width, scrollbarXAxis.width);
                } else {
                  return;
                }
              }
              navigator.left = pick(
                xAxis.left,
                // in case of scrollbar only, without navigator
                chart.plotLeft + scrollbarHeight + (inverted ? chart.plotWidth : 0)
              );
              var zoomedMax = navigator.size = navigatorSize = pick(xAxis.len, (inverted ? chart.plotHeight : chart.plotWidth) - 2 * scrollbarHeight);
              if (inverted) {
                navigatorWidth = scrollbarHeight;
              } else {
                navigatorWidth = navigatorSize + 2 * scrollbarHeight;
              }
              pxMin = pick(pxMin, xAxis.toPixels(min, true));
              pxMax = pick(pxMax, xAxis.toPixels(max, true));
              if (!isNumber(pxMin) || Math.abs(pxMin) === Infinity) {
                pxMin = 0;
                pxMax = navigatorWidth;
              }
              var newMin = xAxis.toValue(
                pxMin,
                true
              ), newMax = xAxis.toValue(
                pxMax,
                true
              ), currentRange = Math.abs(correctFloat(newMax - newMin));
              if (currentRange < minRange) {
                if (this.grabbedLeft) {
                  pxMin = xAxis.toPixels(newMax - minRange - pointRange, true);
                } else if (this.grabbedRight) {
                  pxMax = xAxis.toPixels(newMin + minRange + pointRange, true);
                }
              } else if (defined(maxRange) && correctFloat(currentRange - pointRange) > maxRange) {
                if (this.grabbedLeft) {
                  pxMin = xAxis.toPixels(newMax - maxRange - pointRange, true);
                } else if (this.grabbedRight) {
                  pxMax = xAxis.toPixels(newMin + maxRange + pointRange, true);
                }
              }
              navigator.zoomedMax = clamp(Math.max(pxMin, pxMax), 0, zoomedMax);
              navigator.zoomedMin = clamp(navigator.fixedWidth ? navigator.zoomedMax - navigator.fixedWidth : Math.min(pxMin, pxMax), 0, zoomedMax);
              navigator.range = navigator.zoomedMax - navigator.zoomedMin;
              zoomedMax = Math.round(navigator.zoomedMax);
              var zoomedMin = Math.round(navigator.zoomedMin);
              if (navigatorEnabled) {
                navigator.navigatorGroup.attr({
                  visibility: "inherit"
                });
                verb = rendered && !navigator.hasDragged ? "animate" : "attr";
                navigator.drawMasks(zoomedMin, zoomedMax, inverted, verb);
                navigator.drawOutline(zoomedMin, zoomedMax, inverted, verb);
                if (navigator.navigatorOptions.handles.enabled) {
                  navigator.drawHandle(zoomedMin, 0, inverted, verb);
                  navigator.drawHandle(zoomedMax, 1, inverted, verb);
                }
              }
              if (navigator.scrollbar) {
                if (inverted) {
                  scrollbarTop = navigator.top - scrollbarHeight;
                  scrollbarLeft = navigator.left - scrollbarHeight + (navigatorEnabled || !scrollbarXAxis.opposite ? 0 : (
                    // Multiple axes has offsets:
                    (scrollbarXAxis.titleOffset || 0) + // Self margin from the axis.title
                    scrollbarXAxis.axisTitleMargin
                  ));
                  scrollbarHeight = navigatorSize + 2 * scrollbarHeight;
                } else {
                  scrollbarTop = navigator.top + (navigatorEnabled ? navigator.height : -scrollbarHeight);
                  scrollbarLeft = navigator.left - scrollbarHeight;
                }
                navigator.scrollbar.position(scrollbarLeft, scrollbarTop, navigatorWidth, scrollbarHeight);
                navigator.scrollbar.setRange(
                  // Use real value, not rounded because range can be very small
                  // (#1716)
                  navigator.zoomedMin / (navigatorSize || 1),
                  navigator.zoomedMax / (navigatorSize || 1)
                );
              }
              navigator.rendered = true;
            };
            Navigator2.prototype.addMouseEvents = function() {
              var navigator = this, chart = navigator.chart, container = chart.container;
              var eventsToUnbind = [], mouseMoveHandler, mouseUpHandler;
              navigator.mouseMoveHandler = mouseMoveHandler = function(e) {
                navigator.onMouseMove(e);
              };
              navigator.mouseUpHandler = mouseUpHandler = function(e) {
                navigator.onMouseUp(e);
              };
              eventsToUnbind = navigator.getPartsEvents("mousedown");
              eventsToUnbind.push(addEvent(chart.renderTo, "mousemove", mouseMoveHandler), addEvent(container.ownerDocument, "mouseup", mouseUpHandler));
              if (hasTouch) {
                eventsToUnbind.push(addEvent(chart.renderTo, "touchmove", mouseMoveHandler), addEvent(container.ownerDocument, "touchend", mouseUpHandler));
                eventsToUnbind.concat(navigator.getPartsEvents("touchstart"));
              }
              navigator.eventsToUnbind = eventsToUnbind;
              if (navigator.series && navigator.series[0]) {
                eventsToUnbind.push(addEvent(navigator.series[0].xAxis, "foundExtremes", function() {
                  chart.navigator.modifyNavigatorAxisExtremes();
                }));
              }
            };
            Navigator2.prototype.getPartsEvents = function(eventName) {
              var navigator = this, events = [];
              ["shades", "handles"].forEach(function(name) {
                navigator[name].forEach(function(navigatorItem, index) {
                  events.push(addEvent(navigatorItem.element, eventName, function(e) {
                    navigator[name + "Mousedown"](e, index);
                  }));
                });
              });
              return events;
            };
            Navigator2.prototype.shadesMousedown = function(e, index) {
              e = this.chart.pointer.normalize(e);
              var navigator = this, chart = navigator.chart, xAxis = navigator.xAxis, zoomedMin = navigator.zoomedMin, navigatorSize = navigator.size, range = navigator.range;
              var navigatorPosition = navigator.left, chartX = e.chartX, fixedMax, fixedMin, ext, left;
              if (chart.inverted) {
                chartX = e.chartY;
                navigatorPosition = navigator.top;
              }
              if (index === 1) {
                navigator.grabbedCenter = chartX;
                navigator.fixedWidth = range;
                navigator.dragOffset = chartX - zoomedMin;
              } else {
                left = chartX - navigatorPosition - range / 2;
                if (index === 0) {
                  left = Math.max(0, left);
                } else if (index === 2 && left + range >= navigatorSize) {
                  left = navigatorSize - range;
                  if (navigator.reversedExtremes) {
                    left -= range;
                    fixedMin = navigator.getUnionExtremes().dataMin;
                  } else {
                    fixedMax = navigator.getUnionExtremes().dataMax;
                  }
                }
                if (left !== zoomedMin) {
                  navigator.fixedWidth = range;
                  ext = xAxis.navigatorAxis.toFixedRange(left, left + range, fixedMin, fixedMax);
                  if (defined(ext.min)) {
                    chart.xAxis[0].setExtremes(
                      Math.min(ext.min, ext.max),
                      Math.max(ext.min, ext.max),
                      true,
                      null,
                      // auto animation
                      { trigger: "navigator" }
                    );
                  }
                }
              }
            };
            Navigator2.prototype.handlesMousedown = function(e, index) {
              e = this.chart.pointer.normalize(e);
              var navigator = this, chart = navigator.chart, baseXAxis = chart.xAxis[0], reverse = navigator.reversedExtremes;
              if (index === 0) {
                navigator.grabbedLeft = true;
                navigator.otherHandlePos = navigator.zoomedMax;
                navigator.fixedExtreme = reverse ? baseXAxis.min : baseXAxis.max;
              } else {
                navigator.grabbedRight = true;
                navigator.otherHandlePos = navigator.zoomedMin;
                navigator.fixedExtreme = reverse ? baseXAxis.max : baseXAxis.min;
              }
              chart.fixedRange = null;
            };
            Navigator2.prototype.onMouseMove = function(e) {
              var navigator = this, chart = navigator.chart, navigatorSize = navigator.navigatorSize, range = navigator.range, dragOffset = navigator.dragOffset, inverted = chart.inverted;
              var left = navigator.left, chartX;
              if (!e.touches || e.touches[0].pageX !== 0) {
                e = chart.pointer.normalize(e);
                chartX = e.chartX;
                if (inverted) {
                  left = navigator.top;
                  chartX = e.chartY;
                }
                if (navigator.grabbedLeft) {
                  navigator.hasDragged = true;
                  navigator.render(0, 0, chartX - left, navigator.otherHandlePos);
                } else if (navigator.grabbedRight) {
                  navigator.hasDragged = true;
                  navigator.render(0, 0, navigator.otherHandlePos, chartX - left);
                } else if (navigator.grabbedCenter) {
                  navigator.hasDragged = true;
                  if (chartX < dragOffset) {
                    chartX = dragOffset;
                  } else if (chartX > navigatorSize + dragOffset - range) {
                    chartX = navigatorSize + dragOffset - range;
                  }
                  navigator.render(0, 0, chartX - dragOffset, chartX - dragOffset + range);
                }
                if (navigator.hasDragged && navigator.scrollbar && pick(
                  navigator.scrollbar.options.liveRedraw,
                  // By default, don't run live redraw on VML, on touch
                  // devices or if the chart is in boost.
                  H.svg && !isTouchDevice && !this.chart.boosted
                )) {
                  e.DOMType = e.type;
                  setTimeout(function() {
                    navigator.onMouseUp(e);
                  }, 0);
                }
              }
            };
            Navigator2.prototype.onMouseUp = function(e) {
              var navigator = this, chart = navigator.chart, xAxis = navigator.xAxis, scrollbar = navigator.scrollbar, DOMEvent = e.DOMEvent || e, inverted = chart.inverted, verb = navigator.rendered && !navigator.hasDragged ? "animate" : "attr";
              var zoomedMax, zoomedMin, unionExtremes, fixedMin, fixedMax, ext;
              if (
                // MouseUp is called for both, navigator and scrollbar (that order),
                // which causes calling afterSetExtremes twice. Prevent first call
                // by checking if scrollbar is going to set new extremes (#6334)
                navigator.hasDragged && (!scrollbar || !scrollbar.hasDragged) || e.trigger === "scrollbar"
              ) {
                unionExtremes = navigator.getUnionExtremes();
                if (navigator.zoomedMin === navigator.otherHandlePos) {
                  fixedMin = navigator.fixedExtreme;
                } else if (navigator.zoomedMax === navigator.otherHandlePos) {
                  fixedMax = navigator.fixedExtreme;
                }
                if (navigator.zoomedMax === navigator.size) {
                  fixedMax = navigator.reversedExtremes ? unionExtremes.dataMin : unionExtremes.dataMax;
                }
                if (navigator.zoomedMin === 0) {
                  fixedMin = navigator.reversedExtremes ? unionExtremes.dataMax : unionExtremes.dataMin;
                }
                ext = xAxis.navigatorAxis.toFixedRange(navigator.zoomedMin, navigator.zoomedMax, fixedMin, fixedMax);
                if (defined(ext.min)) {
                  chart.xAxis[0].setExtremes(
                    Math.min(ext.min, ext.max),
                    Math.max(ext.min, ext.max),
                    true,
                    // Run animation when clicking buttons, scrollbar track etc,
                    // but not when dragging handles or scrollbar
                    navigator.hasDragged ? false : null,
                    {
                      trigger: "navigator",
                      triggerOp: "navigator-drag",
                      DOMEvent
                      // #1838
                    }
                  );
                }
              }
              if (e.DOMType !== "mousemove" && e.DOMType !== "touchmove") {
                navigator.grabbedLeft = navigator.grabbedRight = navigator.grabbedCenter = navigator.fixedWidth = navigator.fixedExtreme = navigator.otherHandlePos = navigator.hasDragged = navigator.dragOffset = null;
              }
              if (navigator.navigatorEnabled && isNumber(navigator.zoomedMin) && isNumber(navigator.zoomedMax)) {
                zoomedMin = Math.round(navigator.zoomedMin);
                zoomedMax = Math.round(navigator.zoomedMax);
                if (navigator.shades) {
                  navigator.drawMasks(zoomedMin, zoomedMax, inverted, verb);
                }
                if (navigator.outline) {
                  navigator.drawOutline(zoomedMin, zoomedMax, inverted, verb);
                }
                if (navigator.navigatorOptions.handles.enabled && Object.keys(navigator.handles).length === navigator.handles.length) {
                  navigator.drawHandle(zoomedMin, 0, inverted, verb);
                  navigator.drawHandle(zoomedMax, 1, inverted, verb);
                }
              }
            };
            Navigator2.prototype.removeEvents = function() {
              if (this.eventsToUnbind) {
                this.eventsToUnbind.forEach(function(unbind) {
                  unbind();
                });
                this.eventsToUnbind = void 0;
              }
              this.removeBaseSeriesEvents();
            };
            Navigator2.prototype.removeBaseSeriesEvents = function() {
              var baseSeries = this.baseSeries || [];
              if (this.navigatorEnabled && baseSeries[0]) {
                if (this.navigatorOptions.adaptToUpdatedData !== false) {
                  baseSeries.forEach(function(series) {
                    removeEvent(series, "updatedData", this.updatedDataHandler);
                  }, this);
                }
                if (baseSeries[0].xAxis) {
                  removeEvent(baseSeries[0].xAxis, "foundExtremes", this.modifyBaseAxisExtremes);
                }
              }
            };
            Navigator2.prototype.init = function(chart) {
              var chartOptions = chart.options, navigatorOptions = chartOptions.navigator || {}, navigatorEnabled = navigatorOptions.enabled, scrollbarOptions = chartOptions.scrollbar || {}, scrollbarEnabled = scrollbarOptions.enabled, height = navigatorEnabled && navigatorOptions.height || 0, scrollbarHeight = scrollbarEnabled && scrollbarOptions.height || 0;
              this.handles = [];
              this.shades = [];
              this.chart = chart;
              this.setBaseSeries();
              this.height = height;
              this.scrollbarHeight = scrollbarHeight;
              this.scrollbarEnabled = scrollbarEnabled;
              this.navigatorEnabled = navigatorEnabled;
              this.navigatorOptions = navigatorOptions;
              this.scrollbarOptions = scrollbarOptions;
              this.outlineHeight = height + scrollbarHeight;
              this.opposite = pick(navigatorOptions.opposite, Boolean(!navigatorEnabled && chart.inverted));
              var navigator = this, baseSeries = navigator.baseSeries, xAxisIndex = chart.xAxis.length, yAxisIndex = chart.yAxis.length, baseXaxis = baseSeries && baseSeries[0] && baseSeries[0].xAxis || chart.xAxis[0] || { options: {} };
              chart.isDirtyBox = true;
              if (navigator.navigatorEnabled) {
                navigator.xAxis = new Axis(chart, merge({
                  // inherit base xAxis' break and ordinal options
                  breaks: baseXaxis.options.breaks,
                  ordinal: baseXaxis.options.ordinal
                }, navigatorOptions.xAxis, {
                  id: "navigator-x-axis",
                  yAxis: "navigator-y-axis",
                  isX: true,
                  type: "datetime",
                  index: xAxisIndex,
                  isInternal: true,
                  offset: 0,
                  keepOrdinalPadding: true,
                  startOnTick: false,
                  endOnTick: false,
                  minPadding: 0,
                  maxPadding: 0,
                  zoomEnabled: false
                }, chart.inverted ? {
                  offsets: [scrollbarHeight, 0, -scrollbarHeight, 0],
                  width: height
                } : {
                  offsets: [0, -scrollbarHeight, 0, scrollbarHeight],
                  height
                }));
                navigator.yAxis = new Axis(chart, merge(navigatorOptions.yAxis, {
                  id: "navigator-y-axis",
                  alignTicks: false,
                  offset: 0,
                  index: yAxisIndex,
                  isInternal: true,
                  reversed: pick(navigatorOptions.yAxis && navigatorOptions.yAxis.reversed, chart.yAxis[0] && chart.yAxis[0].reversed, false),
                  zoomEnabled: false
                }, chart.inverted ? {
                  width: height
                } : {
                  height
                }));
                if (baseSeries || navigatorOptions.series.data) {
                  navigator.updateNavigatorSeries(false);
                } else if (chart.series.length === 0) {
                  navigator.unbindRedraw = addEvent(chart, "beforeRedraw", function() {
                    if (chart.series.length > 0 && !navigator.series) {
                      navigator.setBaseSeries();
                      navigator.unbindRedraw();
                    }
                  });
                }
                navigator.reversedExtremes = chart.inverted && !navigator.xAxis.reversed || !chart.inverted && navigator.xAxis.reversed;
                navigator.renderElements();
                navigator.addMouseEvents();
              } else {
                navigator.xAxis = {
                  chart,
                  navigatorAxis: {
                    fake: true
                  },
                  translate: function(value, reverse) {
                    var axis = chart.xAxis[0], ext = axis.getExtremes(), scrollTrackWidth = axis.len - 2 * scrollbarHeight, min = numExt("min", axis.options.min, ext.dataMin), valueRange = numExt("max", axis.options.max, ext.dataMax) - min;
                    return reverse ? (
                      // from pixel to value
                      value * valueRange / scrollTrackWidth + min
                    ) : (
                      // from value to pixel
                      scrollTrackWidth * (value - min) / valueRange
                    );
                  },
                  toPixels: function(value) {
                    return this.translate(value);
                  },
                  toValue: function(value) {
                    return this.translate(value, true);
                  }
                };
                navigator.xAxis.navigatorAxis.axis = navigator.xAxis;
                navigator.xAxis.navigatorAxis.toFixedRange = NavigatorAxisAdditions.prototype.toFixedRange.bind(navigator.xAxis.navigatorAxis);
              }
              if (chart.options.scrollbar.enabled) {
                chart.scrollbar = navigator.scrollbar = new Scrollbar(chart.renderer, merge(chart.options.scrollbar, {
                  margin: navigator.navigatorEnabled ? 0 : 10,
                  vertical: chart.inverted
                }), chart);
                addEvent(navigator.scrollbar, "changed", function(e) {
                  var range = navigator.size, to = range * this.to, from = range * this.from;
                  navigator.hasDragged = navigator.scrollbar.hasDragged;
                  navigator.render(0, 0, from, to);
                  if (this.shouldUpdateExtremes(e.DOMType)) {
                    setTimeout(function() {
                      navigator.onMouseUp(e);
                    });
                  }
                });
              }
              navigator.addBaseSeriesEvents();
              navigator.addChartEvents();
            };
            Navigator2.prototype.getUnionExtremes = function(returnFalseOnNoBaseSeries) {
              var baseAxis = this.chart.xAxis[0], navAxis = this.xAxis, navAxisOptions = navAxis.options, baseAxisOptions = baseAxis.options;
              var ret;
              if (!returnFalseOnNoBaseSeries || baseAxis.dataMin !== null) {
                ret = {
                  dataMin: pick(
                    // #4053
                    navAxisOptions && navAxisOptions.min,
                    numExt("min", baseAxisOptions.min, baseAxis.dataMin, navAxis.dataMin, navAxis.min)
                  ),
                  dataMax: pick(navAxisOptions && navAxisOptions.max, numExt("max", baseAxisOptions.max, baseAxis.dataMax, navAxis.dataMax, navAxis.max))
                };
              }
              return ret;
            };
            Navigator2.prototype.setBaseSeries = function(baseSeriesOptions, redraw) {
              var chart = this.chart, baseSeries = this.baseSeries = [];
              baseSeriesOptions = baseSeriesOptions || chart.options && chart.options.navigator.baseSeries || (chart.series.length ? (
                // Find the first non-navigator series (#8430)
                find(chart.series, function(s) {
                  return !s.options.isInternal;
                }).index
              ) : 0);
              (chart.series || []).forEach(function(series, i) {
                if (
                  // Don't include existing nav series
                  !series.options.isInternal && (series.options.showInNavigator || (i === baseSeriesOptions || series.options.id === baseSeriesOptions) && series.options.showInNavigator !== false)
                ) {
                  baseSeries.push(series);
                }
              });
              if (this.xAxis && !this.xAxis.navigatorAxis.fake) {
                this.updateNavigatorSeries(true, redraw);
              }
            };
            Navigator2.prototype.updateNavigatorSeries = function(addEvents, redraw) {
              var navigator = this, chart = navigator.chart, baseSeries = navigator.baseSeries, navSeriesMixin = {
                enableMouseTracking: false,
                index: null,
                linkedTo: null,
                group: "nav",
                padXAxis: false,
                xAxis: "navigator-x-axis",
                yAxis: "navigator-y-axis",
                showInLegend: false,
                stacking: void 0,
                isInternal: true,
                states: {
                  inactive: {
                    opacity: 1
                  }
                }
              }, navigatorSeries = navigator.series = (navigator.series || []).filter(function(navSeries) {
                var base = navSeries.baseSeries;
                if (baseSeries.indexOf(base) < 0) {
                  if (base) {
                    removeEvent(base, "updatedData", navigator.updatedDataHandler);
                    delete base.navigatorSeries;
                  }
                  if (navSeries.chart) {
                    navSeries.destroy();
                  }
                  return false;
                }
                return true;
              });
              var baseOptions, mergedNavSeriesOptions, chartNavigatorSeriesOptions = navigator.navigatorOptions.series, baseNavigatorOptions;
              if (baseSeries && baseSeries.length) {
                baseSeries.forEach(function(base) {
                  var linkedNavSeries = base.navigatorSeries, userNavOptions = extend(
                    // Grab color and visibility from base as default
                    {
                      color: base.color,
                      visible: base.visible
                    },
                    !isArray(chartNavigatorSeriesOptions) ? chartNavigatorSeriesOptions : defaultOptions.navigator.series
                  );
                  if (linkedNavSeries && navigator.navigatorOptions.adaptToUpdatedData === false) {
                    return;
                  }
                  navSeriesMixin.name = "Navigator " + baseSeries.length;
                  baseOptions = base.options || {};
                  baseNavigatorOptions = baseOptions.navigatorOptions || {};
                  userNavOptions.dataLabels = splat(userNavOptions.dataLabels);
                  mergedNavSeriesOptions = merge(baseOptions, navSeriesMixin, userNavOptions, baseNavigatorOptions);
                  mergedNavSeriesOptions.pointRange = pick(
                    // Stricte set pointRange in options
                    userNavOptions.pointRange,
                    baseNavigatorOptions.pointRange,
                    // Fallback to default values, e.g. `null` for column
                    defaultOptions.plotOptions[mergedNavSeriesOptions.type || "line"].pointRange
                  );
                  var navigatorSeriesData = baseNavigatorOptions.data || userNavOptions.data;
                  navigator.hasNavigatorData = navigator.hasNavigatorData || !!navigatorSeriesData;
                  mergedNavSeriesOptions.data = navigatorSeriesData || baseOptions.data && baseOptions.data.slice(0);
                  if (linkedNavSeries && linkedNavSeries.options) {
                    linkedNavSeries.update(mergedNavSeriesOptions, redraw);
                  } else {
                    base.navigatorSeries = chart.initSeries(mergedNavSeriesOptions);
                    base.navigatorSeries.baseSeries = base;
                    navigatorSeries.push(base.navigatorSeries);
                  }
                });
              }
              if (chartNavigatorSeriesOptions.data && !(baseSeries && baseSeries.length) || isArray(chartNavigatorSeriesOptions)) {
                navigator.hasNavigatorData = false;
                chartNavigatorSeriesOptions = splat(chartNavigatorSeriesOptions);
                chartNavigatorSeriesOptions.forEach(function(userSeriesOptions, i) {
                  navSeriesMixin.name = "Navigator " + (navigatorSeries.length + 1);
                  mergedNavSeriesOptions = merge(defaultOptions.navigator.series, {
                    // Since we don't have a base series to pull color from,
                    // try to fake it by using color from series with same
                    // index. Otherwise pull from the colors array. We need
                    // an explicit color as otherwise updates will increment
                    // color counter and we'll get a new color for each
                    // update of the nav series.
                    color: chart.series[i] && !chart.series[i].options.isInternal && chart.series[i].color || chart.options.colors[i] || chart.options.colors[0]
                  }, navSeriesMixin, userSeriesOptions);
                  mergedNavSeriesOptions.data = userSeriesOptions.data;
                  if (mergedNavSeriesOptions.data) {
                    navigator.hasNavigatorData = true;
                    navigatorSeries.push(chart.initSeries(mergedNavSeriesOptions));
                  }
                });
              }
              if (addEvents) {
                this.addBaseSeriesEvents();
              }
            };
            Navigator2.prototype.addBaseSeriesEvents = function() {
              var _this = this;
              var navigator = this, baseSeries = navigator.baseSeries || [];
              if (baseSeries[0] && baseSeries[0].xAxis) {
                baseSeries[0].eventsToUnbind.push(addEvent(baseSeries[0].xAxis, "foundExtremes", this.modifyBaseAxisExtremes));
              }
              baseSeries.forEach(function(base) {
                base.eventsToUnbind.push(addEvent(base, "show", function() {
                  if (this.navigatorSeries) {
                    this.navigatorSeries.setVisible(true, false);
                  }
                }));
                base.eventsToUnbind.push(addEvent(base, "hide", function() {
                  if (this.navigatorSeries) {
                    this.navigatorSeries.setVisible(false, false);
                  }
                }));
                if (_this.navigatorOptions.adaptToUpdatedData !== false) {
                  if (base.xAxis) {
                    base.eventsToUnbind.push(addEvent(base, "updatedData", _this.updatedDataHandler));
                  }
                }
                base.eventsToUnbind.push(addEvent(base, "remove", function() {
                  if (this.navigatorSeries) {
                    erase(navigator.series, this.navigatorSeries);
                    if (defined(this.navigatorSeries.options)) {
                      this.navigatorSeries.remove(false);
                    }
                    delete this.navigatorSeries;
                  }
                }));
              });
            };
            Navigator2.prototype.getBaseSeriesMin = function(currentSeriesMin) {
              return this.baseSeries.reduce(function(min, series) {
                return Math.min(min, series.xData && series.xData.length ? series.xData[0] : min);
              }, currentSeriesMin);
            };
            Navigator2.prototype.modifyNavigatorAxisExtremes = function() {
              var xAxis = this.xAxis;
              if (typeof xAxis.getExtremes !== "undefined") {
                var unionExtremes = this.getUnionExtremes(true);
                if (unionExtremes && (unionExtremes.dataMin !== xAxis.min || unionExtremes.dataMax !== xAxis.max)) {
                  xAxis.min = unionExtremes.dataMin;
                  xAxis.max = unionExtremes.dataMax;
                }
              }
            };
            Navigator2.prototype.modifyBaseAxisExtremes = function() {
              var baseXAxis = this, navigator = baseXAxis.chart.navigator, baseExtremes = baseXAxis.getExtremes(), baseMin = baseExtremes.min, baseMax = baseExtremes.max, baseDataMin = baseExtremes.dataMin, baseDataMax = baseExtremes.dataMax, range = baseMax - baseMin, stickToMin = navigator.stickToMin, stickToMax = navigator.stickToMax, overscroll = pick(baseXAxis.options.overscroll, 0), navigatorSeries = navigator.series && navigator.series[0], hasSetExtremes = !!baseXAxis.setExtremes, unmutable = baseXAxis.eventArgs && baseXAxis.eventArgs.trigger === "rangeSelectorButton";
              var newMax, newMin;
              if (!unmutable) {
                if (stickToMin) {
                  newMin = baseDataMin;
                  newMax = newMin + range;
                }
                if (stickToMax) {
                  newMax = baseDataMax + overscroll;
                  if (!stickToMin) {
                    newMin = Math.max(
                      baseDataMin,
                      // don't go below data extremes (#13184)
                      newMax - range,
                      navigator.getBaseSeriesMin(navigatorSeries && navigatorSeries.xData ? navigatorSeries.xData[0] : -Number.MAX_VALUE)
                    );
                  }
                }
                if (hasSetExtremes && (stickToMin || stickToMax)) {
                  if (isNumber(newMin)) {
                    baseXAxis.min = baseXAxis.userMin = newMin;
                    baseXAxis.max = baseXAxis.userMax = newMax;
                  }
                }
              }
              navigator.stickToMin = navigator.stickToMax = null;
            };
            Navigator2.prototype.updatedDataHandler = function() {
              var navigator = this.chart.navigator, baseSeries = this, navigatorSeries = this.navigatorSeries, shouldStickToMax = navigator.reversedExtremes ? Math.round(navigator.zoomedMin) === 0 : Math.round(navigator.zoomedMax) >= Math.round(navigator.size);
              navigator.stickToMax = pick(this.chart.options.navigator && this.chart.options.navigator.stickToMax, shouldStickToMax);
              navigator.stickToMin = navigator.shouldStickToMin(baseSeries, navigator);
              if (navigatorSeries && !navigator.hasNavigatorData) {
                navigatorSeries.options.pointStart = baseSeries.xData[0];
                navigatorSeries.setData(baseSeries.options.data, false, null, false);
              }
            };
            Navigator2.prototype.shouldStickToMin = function(baseSeries, navigator) {
              var xDataMin = navigator.getBaseSeriesMin(baseSeries.xData[0]), xAxis = baseSeries.xAxis, max = xAxis.max, min = xAxis.min, range = xAxis.options.range;
              var stickToMin = true;
              if (isNumber(max) && isNumber(min)) {
                if (range && max - xDataMin > 0) {
                  stickToMin = max - xDataMin < range;
                } else {
                  stickToMin = min <= xDataMin;
                }
              } else {
                stickToMin = false;
              }
              return stickToMin;
            };
            Navigator2.prototype.addChartEvents = function() {
              if (!this.eventsToUnbind) {
                this.eventsToUnbind = [];
              }
              this.eventsToUnbind.push(
                // Move the scrollbar after redraw, like after data updata even if
                // axes don't redraw
                addEvent(this.chart, "redraw", function() {
                  var navigator = this.navigator, xAxis = navigator && (navigator.baseSeries && navigator.baseSeries[0] && navigator.baseSeries[0].xAxis || this.xAxis[0]);
                  if (xAxis) {
                    navigator.render(
                      xAxis.min,
                      xAxis.max
                    );
                  }
                }),
                // Make room for the navigator, can be placed around the chart:
                addEvent(this.chart, "getMargins", function() {
                  var chart = this, navigator = chart.navigator, marginName = navigator.opposite ? "plotTop" : "marginBottom";
                  if (chart.inverted) {
                    marginName = navigator.opposite ? "marginRight" : "plotLeft";
                  }
                  chart[marginName] = (chart[marginName] || 0) + (navigator.navigatorEnabled || !chart.inverted ? navigator.outlineHeight : 0) + navigator.navigatorOptions.margin;
                })
              );
            };
            Navigator2.prototype.destroy = function() {
              var _this = this;
              this.removeEvents();
              if (this.xAxis) {
                erase(this.chart.xAxis, this.xAxis);
                erase(this.chart.axes, this.xAxis);
              }
              if (this.yAxis) {
                erase(this.chart.yAxis, this.yAxis);
                erase(this.chart.axes, this.yAxis);
              }
              (this.series || []).forEach(function(s) {
                if (s.destroy) {
                  s.destroy();
                }
              });
              [
                "series",
                "xAxis",
                "yAxis",
                "shades",
                "outline",
                "scrollbarTrack",
                "scrollbarRifles",
                "scrollbarGroup",
                "scrollbar",
                "navigatorGroup",
                "rendered"
              ].forEach(function(prop) {
                if (_this[prop] && _this[prop].destroy) {
                  _this[prop].destroy();
                }
                _this[prop] = null;
              });
              [this.handles].forEach(function(coll) {
                destroyObjectProperties(coll);
              });
            };
            return Navigator2;
          })()
        );
        return Navigator;
      });
      _registerModule(_modules, "Stock/RangeSelector/RangeSelectorDefaults.js", [], function() {
        var lang = {
          /**
           * The text for the label for the range selector buttons.
           *
           * @product highstock gantt
           */
          rangeSelectorZoom: "Zoom",
          /**
               * The text for the label for the "from" input box in the range
               * selector. Since v9.0,
          this string is empty as the label is not
               * rendered by default.
               *
               * @product highstock gantt
               */
          rangeSelectorFrom: "",
          /**
           * The text for the label for the "to" input box in the range selector.
           *
           * @product highstock gantt
           */
          rangeSelectorTo: "→"
        };
        var rangeSelector = {
          /**
           * Whether to enable all buttons from the start. By default buttons are
           * only enabled if the corresponding time range exists on the X axis,
           * but enabling all buttons allows for dynamically loading different
           * time ranges.
           *
           * @sample {highstock} stock/rangeselector/allbuttonsenabled-true/
           *         All buttons enabled
           *
           * @since     2.0.3
           */
          allButtonsEnabled: false,
          /**
           * An array of configuration objects for the buttons.
           *
           * Defaults to:
           * ```js
           * buttons: [{
           *     type: 'month',
           *     count: 1,
           *     text: '1m',
           *     title: 'View 1 month'
           * }, {
           *     type: 'month',
           *     count: 3,
           *     text: '3m',
           *     title: 'View 3 months'
           * }, {
           *     type: 'month',
           *     count: 6,
           *     text: '6m',
           *     title: 'View 6 months'
           * }, {
           *     type: 'ytd',
           *     text: 'YTD',
           *     title: 'View year to date'
           * }, {
           *     type: 'year',
           *     count: 1,
           *     text: '1y',
           *     title: 'View 1 year'
           * }, {
           *     type: 'all',
           *     text: 'All',
           *     title: 'View all'
           * }]
           * ```
           *
           * @sample {highstock} stock/rangeselector/datagrouping/
           *         Data grouping by buttons
           *
           * @type      {Array<*>}
           */
          buttons: void 0,
          /**
               * How many units of the defined type the button should span. If `type`
               * is "month" and `count` is 3,
          the button spans three months.
               *
               * @type      {number}
               * @default   1
               * @apioption rangeSelector.buttons.count
               */
          /**
               * Fires when clicking on the rangeSelector button. One parameter,
               * event,
          is passed to the function,
          containing common event
               * information.
               *
               * ```js
               * click: function(e) {
               *   console.log(this);
           * }
           * ```
           *
           * Return false to stop default button's click action.
           *
           * @sample {highstock} stock/rangeselector/button-click/
           *         Click event on the button
           *
           * @type      {Highcharts.RangeSelectorClickCallbackFunction}
           * @apioption rangeSelector.buttons.events.click
           */
          /**
           * Additional range (in milliseconds) added to the end of the calculated
           * time span.
           *
           * @sample {highstock} stock/rangeselector/min-max-offsets/
           *         Button offsets
           *
           * @type      {number}
           * @default   0
           * @since     6.0.0
           * @apioption rangeSelector.buttons.offsetMax
           */
          /**
           * Additional range (in milliseconds) added to the start of the
           * calculated time span.
           *
           * @sample {highstock} stock/rangeselector/min-max-offsets/
           *         Button offsets
           *
           * @type      {number}
           * @default   0
           * @since     6.0.0
           * @apioption rangeSelector.buttons.offsetMin
           */
          /**
           * When buttons apply dataGrouping on a series, by default zooming
           * in/out will deselect buttons and unset dataGrouping. Enable this
           * option to keep buttons selected when extremes change.
           *
           * @sample {highstock} stock/rangeselector/preserve-datagrouping/
           *         Different preserveDataGrouping settings
           *
           * @type      {boolean}
           * @default   false
           * @since     6.1.2
           * @apioption rangeSelector.buttons.preserveDataGrouping
           */
          /**
           * A custom data grouping object for each button.
           *
           * @see [series.dataGrouping](#plotOptions.series.dataGrouping)
           *
           * @sample {highstock} stock/rangeselector/datagrouping/
           *         Data grouping by range selector buttons
           *
           * @type      {*}
           * @extends   plotOptions.series.dataGrouping
           * @apioption rangeSelector.buttons.dataGrouping
           */
          /**
           * The text for the button itself.
           *
           * @type      {string}
           * @apioption rangeSelector.buttons.text
           */
          /**
           * Explanation for the button, shown as a tooltip on hover, and used by
           * assistive technology.
           *
           * @type      {string}
           * @apioption rangeSelector.buttons.title
           */
          /**
           * Defined the time span for the button. Can be one of `millisecond`,
           * `second`, `minute`, `hour`, `day`, `week`, `month`, `year`, `ytd`,
           * and `all`.
           *
           * @type       {Highcharts.RangeSelectorButtonTypeValue}
           * @apioption  rangeSelector.buttons.type
           */
          /**
           * The space in pixels between the buttons in the range selector.
           */
          buttonSpacing: 5,
          /**
           * Whether to collapse the range selector buttons into a dropdown when
           * there is not enough room to show everything in a single row, instead
           * of dividing the range selector into multiple rows.
           * Can be one of the following:
           *  - `always`: Always collapse
           *  - `responsive`: Only collapse when there is not enough room
           *  - `never`: Never collapse
           *
           * @sample {highstock} stock/rangeselector/dropdown/
           *         Dropdown option
           *
           * @validvalue ["always", "responsive", "never"]
           * @since 9.0.0
           */
          dropdown: "responsive",
          /**
           * Enable or disable the range selector. Default to `true` for stock
           * charts, using the `stockChart` factory.
           *
           * @sample {highstock} stock/rangeselector/enabled/
           *         Disable the range selector
           *
           * @type {boolean|undefined}
           * @default {highstock} true
           */
          enabled: void 0,
          /**
           * The vertical alignment of the rangeselector box. Allowed properties
           * are `top`, `middle`, `bottom`.
           *
           * @sample {highstock} stock/rangeselector/vertical-align-middle/
           *         Middle
           * @sample {highstock} stock/rangeselector/vertical-align-bottom/
           *         Bottom
           *
           * @type  {Highcharts.VerticalAlignValue}
           * @since 6.0.0
           */
          verticalAlign: "top",
          /**
           * A collection of attributes for the buttons. The object takes SVG
           * attributes like `fill`, `stroke`, `stroke-width`, as well as `style`,
           * a collection of CSS properties for the text.
           *
           * The object can also be extended with states, so you can set
           * presentational options for `hover`, `select` or `disabled` button
           * states.
           *
           * CSS styles for the text label.
           *
           * In styled mode, the buttons are styled by the
           * `.highcharts-range-selector-buttons .highcharts-button` rule with its
           * different states.
           *
           * @sample {highstock} stock/rangeselector/styling/
           *         Styling the buttons and inputs
           *
           * @type {Highcharts.SVGAttributes}
           */
          buttonTheme: {
            /** @ignore */
            width: 28,
            /** @ignore */
            height: 18,
            /** @ignore */
            padding: 2,
            /** @ignore */
            zIndex: 7
            // #484, #852
          },
          /**
           * When the rangeselector is floating, the plot area does not reserve
           * space for it. This opens for positioning anywhere on the chart.
           *
           * @sample {highstock} stock/rangeselector/floating/
           *         Placing the range selector between the plot area and the
           *         navigator
           *
           * @since 6.0.0
           */
          floating: false,
          /**
           * The x offset of the range selector relative to its horizontal
           * alignment within `chart.spacingLeft` and `chart.spacingRight`.
           *
           * @since 6.0.0
           */
          x: 0,
          /**
           * The y offset of the range selector relative to its horizontal
           * alignment within `chart.spacingLeft` and `chart.spacingRight`.
           *
           * @since 6.0.0
           */
          y: 0,
          /**
           * Deprecated. The height of the range selector. Currently it is
           * calculated dynamically.
           *
           * @deprecated
           * @type  {number|undefined}
           * @since 2.1.9
           */
          height: void 0,
          /**
           * The border color of the date input boxes.
           *
           * @sample {highstock} stock/rangeselector/styling/
           *         Styling the buttons and inputs
           *
           * @type      {Highcharts.ColorString}
           * @since     1.3.7
           */
          inputBoxBorderColor: "none",
          /**
           * The pixel height of the date input boxes.
           *
           * @sample {highstock} stock/rangeselector/styling/
           *         Styling the buttons and inputs
           *
           * @since     1.3.7
           */
          inputBoxHeight: 17,
          /**
           * The pixel width of the date input boxes. When `undefined`, the width
           * is fitted to the rendered content.
           *
           * @sample {highstock} stock/rangeselector/styling/
           *         Styling the buttons and inputs
           *
           * @type   {number|undefined}
           * @since  1.3.7
           */
          inputBoxWidth: void 0,
          /**
           * The date format in the input boxes when not selected for editing.
           * Defaults to `%b %e, %Y`.
           *
           * This is used to determine which type of input to show,
           * `datetime-local`, `date` or `time` and falling back to `text` when
           * the browser does not support the input type or the format contains
           * milliseconds.
           *
           * @sample {highstock} stock/rangeselector/input-type/
           *         Input types
           * @sample {highstock} stock/rangeselector/input-format/
           *         Milliseconds in the range selector
           *
           */
          inputDateFormat: "%b %e, %Y",
          /**
           * A custom callback function to parse values entered in the input boxes
           * and return a valid JavaScript time as milliseconds since 1970.
           * The first argument passed is a value to parse,
           * second is a boolean indicating use of the UTC time.
           *
           * This will only get called for inputs of type `text`. Since v8.2.3,
           * the input type is dynamically determined based on the granularity
           * of the `inputDateFormat` and the browser support.
           *
           * @sample {highstock} stock/rangeselector/input-format/
           *         Milliseconds in the range selector
           *
           * @type      {Highcharts.RangeSelectorParseCallbackFunction}
           * @since     1.3.3
           */
          inputDateParser: void 0,
          /**
           * The date format in the input boxes when they are selected for
           * editing. This must be a format that is recognized by JavaScript
           * Date.parse.
           *
           * This will only be used for inputs of type `text`. Since v8.2.3,
           * the input type is dynamically determined based on the granularity
           * of the `inputDateFormat` and the browser support.
           *
           * @sample {highstock} stock/rangeselector/input-format/
           *         Milliseconds in the range selector
           *
           */
          inputEditDateFormat: "%Y-%m-%d",
          /**
           * Enable or disable the date input boxes.
           */
          inputEnabled: true,
          /**
           * Positioning for the input boxes. Allowed properties are `align`,
           *  `x` and `y`.
           *
           * @since 1.2.4
           */
          inputPosition: {
            /**
             * The alignment of the input box. Allowed properties are `left`,
             * `center`, `right`.
             *
             * @sample {highstock} stock/rangeselector/input-button-position/
             *         Alignment
             *
             * @type  {Highcharts.AlignValue}
             * @since 6.0.0
             */
            align: "right",
            /**
             * X offset of the input row.
             */
            x: 0,
            /**
             * Y offset of the input row.
             */
            y: 0
          },
          /**
           * The space in pixels between the labels and the date input boxes in
           * the range selector.
           *
           * @since 9.0.0
           */
          inputSpacing: 5,
          /**
           * The index of the button to appear pre-selected.
           *
           * @type      {number}
           */
          selected: void 0,
          /**
           * Positioning for the button row.
           *
           * @since 1.2.4
           */
          buttonPosition: {
            /**
             * The alignment of the input box. Allowed properties are `left`,
             * `center`, `right`.
             *
             * @sample {highstock} stock/rangeselector/input-button-position/
             *         Alignment
             *
             * @type  {Highcharts.AlignValue}
             * @since 6.0.0
             */
            align: "left",
            /**
             * X offset of the button row.
             */
            x: 0,
            /**
             * Y offset of the button row.
             */
            y: 0
          },
          /**
           * CSS for the HTML inputs in the range selector.
           *
           * In styled mode, the inputs are styled by the
           * `.highcharts-range-input text` rule in SVG mode, and
           * `input.highcharts-range-selector` when active.
           *
           * @sample {highstock} stock/rangeselector/styling/
           *         Styling the buttons and inputs
           *
           * @type      {Highcharts.CSSObject}
           * @apioption rangeSelector.inputStyle
           */
          inputStyle: {
            /** @ignore */
            color: "#335cad",
            /** @ignore */
            cursor: "pointer"
          },
          /**
           * CSS styles for the labels - the Zoom, From and To texts.
           *
           * In styled mode, the labels are styled by the
           * `.highcharts-range-label` class.
           *
           * @sample {highstock} stock/rangeselector/styling/
           *         Styling the buttons and inputs
           *
           * @type {Highcharts.CSSObject}
           */
          labelStyle: {
            /** @ignore */
            color: "#666666"
            /* Palette.neutralColor60 */
          }
        };
        var RangeSelectorDefaults = {
          lang,
          rangeSelector
        };
        return RangeSelectorDefaults;
      });
      _registerModule(_modules, "Stock/RangeSelector/RangeSelectorComposition.js", [_modules["Core/Defaults.js"], _modules["Stock/RangeSelector/RangeSelectorDefaults.js"], _modules["Core/Utilities.js"]], function(D, RangeSelectorDefaults, U) {
        var defaultOptions = D.defaultOptions, setOptions = D.setOptions;
        var addEvent = U.addEvent, defined = U.defined, extend = U.extend, find = U.find, isNumber = U.isNumber, merge = U.merge, pick = U.pick;
        var chartDestroyEvents = [];
        var composedMembers = [];
        var RangeSelectorConstructor;
        function axisMinFromRange() {
          var rangeOptions = this.range, type = rangeOptions.type, max = this.max, time = this.chart.time, getTrueRange = function(base, count) {
            var timeName = type === "year" ? "FullYear" : "Month";
            var date = new time.Date(base);
            var basePeriod = time.get(
              timeName,
              date
            );
            time.set(timeName, date, basePeriod + count);
            if (basePeriod === time.get(timeName, date)) {
              time.set("Date", date, 0);
            }
            return date.getTime() - base;
          };
          var min, range;
          if (isNumber(rangeOptions)) {
            min = max - rangeOptions;
            range = rangeOptions;
          } else if (rangeOptions) {
            min = max + getTrueRange(max, -(rangeOptions.count || 1));
            if (this.chart) {
              this.chart.fixedRange = max - min;
            }
          }
          var dataMin = pick(
            this.dataMin,
            Number.MIN_VALUE
          );
          if (!isNumber(min)) {
            min = dataMin;
          }
          if (min <= dataMin) {
            min = dataMin;
            if (typeof range === "undefined") {
              range = getTrueRange(min, rangeOptions.count);
            }
            this.newMax = Math.min(min + range, pick(this.dataMax, Number.MAX_VALUE));
          }
          if (!isNumber(max)) {
            min = void 0;
          } else if (!isNumber(rangeOptions) && rangeOptions && rangeOptions._offsetMin) {
            min += rangeOptions._offsetMin;
          }
          return min;
        }
        function compose(AxisClass, ChartClass, RangeSelectorClass) {
          RangeSelectorConstructor = RangeSelectorClass;
          if (composedMembers.indexOf(AxisClass) === -1) {
            composedMembers.push(AxisClass);
            AxisClass.prototype.minFromRange = axisMinFromRange;
          }
          if (composedMembers.indexOf(ChartClass) === -1) {
            composedMembers.push(ChartClass);
            addEvent(ChartClass, "afterGetContainer", onChartAfterGetContainer);
            addEvent(ChartClass, "beforeRender", onChartBeforeRender);
            addEvent(ChartClass, "destroy", onChartDestroy);
            addEvent(ChartClass, "getMargins", onChartGetMargins);
            addEvent(ChartClass, "render", onChartRender);
            addEvent(ChartClass, "update", onChartUpdate);
            var chartProto = ChartClass.prototype;
            chartProto.callbacks.push(onChartCallback);
          }
          if (composedMembers.indexOf(setOptions) === -1) {
            extend(defaultOptions, { rangeSelector: RangeSelectorDefaults.rangeSelector });
            extend(defaultOptions.lang, RangeSelectorDefaults.lang);
          }
        }
        function onChartAfterGetContainer() {
          if (this.options.rangeSelector && this.options.rangeSelector.enabled) {
            this.rangeSelector = new RangeSelectorConstructor(this);
          }
        }
        function onChartBeforeRender() {
          var chart = this, axes = chart.axes, rangeSelector = chart.rangeSelector;
          if (rangeSelector) {
            if (isNumber(rangeSelector.deferredYTDClick)) {
              rangeSelector.clickButton(rangeSelector.deferredYTDClick);
              delete rangeSelector.deferredYTDClick;
            }
            axes.forEach(function(axis) {
              axis.updateNames();
              axis.setScale();
            });
            chart.getAxisMargins();
            rangeSelector.render();
            var verticalAlign = rangeSelector.options.verticalAlign;
            if (!rangeSelector.options.floating) {
              if (verticalAlign === "bottom") {
                this.extraBottomMargin = true;
              } else if (verticalAlign !== "middle") {
                this.extraTopMargin = true;
              }
            }
          }
        }
        function onChartCallback(chart) {
          var extremes, legend, alignTo, verticalAlign;
          var rangeSelector = chart.rangeSelector, redraw = function() {
            if (rangeSelector) {
              extremes = chart.xAxis[0].getExtremes();
              legend = chart.legend;
              verticalAlign = rangeSelector && rangeSelector.options.verticalAlign;
              if (isNumber(extremes.min)) {
                rangeSelector.render(extremes.min, extremes.max);
              }
              if (legend.display && verticalAlign === "top" && verticalAlign === legend.options.verticalAlign) {
                alignTo = merge(chart.spacingBox);
                if (legend.options.layout === "vertical") {
                  alignTo.y = chart.plotTop;
                } else {
                  alignTo.y += rangeSelector.getHeight();
                }
                legend.group.placed = false;
                legend.align(alignTo);
              }
            }
          };
          if (rangeSelector) {
            var events = find(
              chartDestroyEvents,
              function(e) {
                return e[0] === chart;
              }
            );
            if (!events) {
              chartDestroyEvents.push([chart, [
                // redraw the scroller on setExtremes
                addEvent(chart.xAxis[0], "afterSetExtremes", function(e) {
                  if (rangeSelector) {
                    rangeSelector.render(e.min, e.max);
                  }
                }),
                // redraw the scroller chart resize
                addEvent(chart, "redraw", redraw)
              ]]);
            }
            redraw();
          }
        }
        function onChartDestroy() {
          for (var i = 0, iEnd = chartDestroyEvents.length; i < iEnd; ++i) {
            var events = chartDestroyEvents[i];
            if (events[0] === this) {
              events[1].forEach(function(unbind) {
                return unbind();
              });
              chartDestroyEvents.splice(i, 1);
              return;
            }
          }
        }
        function onChartGetMargins() {
          var rangeSelector = this.rangeSelector;
          if (rangeSelector) {
            var rangeSelectorHeight = rangeSelector.getHeight();
            if (this.extraTopMargin) {
              this.plotTop += rangeSelectorHeight;
            }
            if (this.extraBottomMargin) {
              this.marginBottom += rangeSelectorHeight;
            }
          }
        }
        function onChartRender() {
          var chart = this, rangeSelector = chart.rangeSelector;
          if (rangeSelector && !rangeSelector.options.floating) {
            rangeSelector.render();
            var verticalAlign = rangeSelector.options.verticalAlign;
            if (verticalAlign === "bottom") {
              this.extraBottomMargin = true;
            } else if (verticalAlign !== "middle") {
              this.extraTopMargin = true;
            }
          }
        }
        function onChartUpdate(e) {
          var chart = this, options = e.options, optionsRangeSelector = options.rangeSelector, extraBottomMarginWas = this.extraBottomMargin, extraTopMarginWas = this.extraTopMargin;
          var rangeSelector = chart.rangeSelector;
          if (optionsRangeSelector && optionsRangeSelector.enabled && !defined(rangeSelector) && this.options.rangeSelector) {
            this.options.rangeSelector.enabled = true;
            this.rangeSelector = rangeSelector = new RangeSelectorConstructor(this);
          }
          this.extraBottomMargin = false;
          this.extraTopMargin = false;
          if (rangeSelector) {
            onChartCallback(this);
            var verticalAlign = optionsRangeSelector && optionsRangeSelector.verticalAlign || rangeSelector.options && rangeSelector.options.verticalAlign;
            if (!rangeSelector.options.floating) {
              if (verticalAlign === "bottom") {
                this.extraBottomMargin = true;
              } else if (verticalAlign !== "middle") {
                this.extraTopMargin = true;
              }
            }
            if (this.extraBottomMargin !== extraBottomMarginWas || this.extraTopMargin !== extraTopMarginWas) {
              this.isDirtyBox = true;
            }
          }
        }
        var RangeSelectorComposition = {
          compose
        };
        return RangeSelectorComposition;
      });
      _registerModule(_modules, "Stock/RangeSelector/RangeSelector.js", [_modules["Core/Axis/Axis.js"], _modules["Core/Defaults.js"], _modules["Core/Globals.js"], _modules["Stock/RangeSelector/RangeSelectorComposition.js"], _modules["Core/Renderer/SVG/SVGElement.js"], _modules["Core/Utilities.js"]], function(Axis, D, H, RangeSelectorComposition, SVGElement, U) {
        var defaultOptions = D.defaultOptions;
        var addEvent = U.addEvent, createElement = U.createElement, css = U.css, defined = U.defined, destroyObjectProperties = U.destroyObjectProperties, discardElement = U.discardElement, extend = U.extend, fireEvent = U.fireEvent, isNumber = U.isNumber, merge = U.merge, objectEach = U.objectEach, pad = U.pad, pick = U.pick, pInt = U.pInt, splat = U.splat;
        function preferredInputType(format) {
          var ms = format.indexOf("%L") !== -1;
          if (ms) {
            return "text";
          }
          var date = ["a", "A", "d", "e", "w", "b", "B", "m", "o", "y", "Y"].some(function(char) {
            return format.indexOf("%" + char) !== -1;
          });
          var time = ["H", "k", "I", "l", "M", "S"].some(function(char) {
            return format.indexOf("%" + char) !== -1;
          });
          if (date && time) {
            return "datetime-local";
          }
          if (date) {
            return "date";
          }
          if (time) {
            return "time";
          }
          return "text";
        }
        var RangeSelector = (
          /** @class */
          (function() {
            function RangeSelector2(chart) {
              this.buttons = void 0;
              this.buttonOptions = RangeSelector2.prototype.defaultButtons;
              this.initialButtonGroupWidth = 0;
              this.options = void 0;
              this.chart = chart;
              this.init(chart);
            }
            RangeSelector2.compose = function(AxisClass, ChartClass) {
              RangeSelectorComposition.compose(AxisClass, ChartClass, RangeSelector2);
            };
            RangeSelector2.prototype.clickButton = function(i, redraw) {
              var rangeSelector = this, chart = rangeSelector.chart, rangeOptions = rangeSelector.buttonOptions[i], baseAxis = chart.xAxis[0], unionExtremes = chart.scroller && chart.scroller.getUnionExtremes() || baseAxis || {}, type = rangeOptions.type, dataGrouping = rangeOptions.dataGrouping;
              var dataMin = unionExtremes.dataMin, dataMax = unionExtremes.dataMax, newMin, newMax = baseAxis && Math.round(Math.min(
                baseAxis.max,
                pick(
                  dataMax,
                  baseAxis.max
                )
              )), baseXAxisOptions, range = rangeOptions._range, rangeMin, minSetting, rangeSetting, ctx, ytdExtremes, addOffsetMin = true;
              if (dataMin === null || dataMax === null) {
                return;
              }
              chart.fixedRange = range;
              rangeSelector.setSelected(i);
              if (dataGrouping) {
                this.forcedDataGrouping = true;
                Axis.prototype.setDataGrouping.call(baseAxis || { chart: this.chart }, dataGrouping, false);
                this.frozenStates = rangeOptions.preserveDataGrouping;
              }
              if (type === "month" || type === "year") {
                if (!baseAxis) {
                  range = rangeOptions;
                } else {
                  ctx = {
                    range: rangeOptions,
                    max: newMax,
                    chart,
                    dataMin,
                    dataMax
                  };
                  newMin = baseAxis.minFromRange.call(ctx);
                  if (isNumber(ctx.newMax)) {
                    newMax = ctx.newMax;
                  }
                  addOffsetMin = false;
                }
              } else if (range) {
                newMin = Math.max(newMax - range, dataMin);
                newMax = Math.min(newMin + range, dataMax);
                addOffsetMin = false;
              } else if (type === "ytd") {
                if (baseAxis) {
                  if (typeof dataMax === "undefined" || typeof dataMin === "undefined") {
                    dataMin = Number.MAX_VALUE;
                    dataMax = Number.MIN_VALUE;
                    chart.series.forEach(function(series) {
                      var xData = series.xData;
                      if (xData) {
                        dataMin = Math.min(xData[0], dataMin);
                        dataMax = Math.max(xData[xData.length - 1], dataMax);
                      }
                    });
                    redraw = false;
                  }
                  ytdExtremes = rangeSelector.getYTDExtremes(dataMax, dataMin, chart.time.useUTC);
                  newMin = rangeMin = ytdExtremes.min;
                  newMax = ytdExtremes.max;
                } else {
                  rangeSelector.deferredYTDClick = i;
                  return;
                }
              } else if (type === "all" && baseAxis) {
                if (chart.navigator && chart.navigator.baseSeries[0]) {
                  chart.navigator.baseSeries[0].xAxis.options.range = void 0;
                }
                newMin = dataMin;
                newMax = dataMax;
              }
              if (addOffsetMin && rangeOptions._offsetMin && defined(newMin)) {
                newMin += rangeOptions._offsetMin;
              }
              if (rangeOptions._offsetMax && defined(newMax)) {
                newMax += rangeOptions._offsetMax;
              }
              if (this.dropdown) {
                this.dropdown.selectedIndex = i + 1;
              }
              if (!baseAxis) {
                baseXAxisOptions = splat(chart.options.xAxis)[0];
                rangeSetting = baseXAxisOptions.range;
                baseXAxisOptions.range = range;
                minSetting = baseXAxisOptions.min;
                baseXAxisOptions.min = rangeMin;
                addEvent(chart, "load", function resetMinAndRange() {
                  baseXAxisOptions.range = rangeSetting;
                  baseXAxisOptions.min = minSetting;
                });
              } else {
                baseAxis.setExtremes(
                  newMin,
                  newMax,
                  pick(redraw, true),
                  void 0,
                  // auto animation
                  {
                    trigger: "rangeSelectorButton",
                    rangeSelectorButton: rangeOptions
                  }
                );
              }
              fireEvent(this, "afterBtnClick");
            };
            RangeSelector2.prototype.setSelected = function(selected) {
              this.selected = this.options.selected = selected;
            };
            RangeSelector2.prototype.init = function(chart) {
              var rangeSelector = this, options = chart.options.rangeSelector, buttonOptions = options.buttons || rangeSelector.defaultButtons.slice(), selectedOption = options.selected, blurInputs = function() {
                var minInput = rangeSelector.minInput, maxInput = rangeSelector.maxInput;
                if (minInput && minInput.blur) {
                  fireEvent(minInput, "blur");
                }
                if (maxInput && maxInput.blur) {
                  fireEvent(maxInput, "blur");
                }
              };
              rangeSelector.chart = chart;
              rangeSelector.options = options;
              rangeSelector.buttons = [];
              rangeSelector.buttonOptions = buttonOptions;
              this.eventsToUnbind = [];
              this.eventsToUnbind.push(addEvent(chart.container, "mousedown", blurInputs));
              this.eventsToUnbind.push(addEvent(chart, "resize", blurInputs));
              buttonOptions.forEach(rangeSelector.computeButtonRange);
              if (typeof selectedOption !== "undefined" && buttonOptions[selectedOption]) {
                this.clickButton(selectedOption, false);
              }
              this.eventsToUnbind.push(addEvent(chart, "load", function() {
                if (chart.xAxis && chart.xAxis[0]) {
                  addEvent(chart.xAxis[0], "setExtremes", function(e) {
                    if (this.max - this.min !== chart.fixedRange && e.trigger !== "rangeSelectorButton" && e.trigger !== "updatedData" && rangeSelector.forcedDataGrouping && !rangeSelector.frozenStates) {
                      this.setDataGrouping(false, false);
                    }
                  });
                }
              }));
            };
            RangeSelector2.prototype.updateButtonStates = function() {
              var rangeSelector = this, chart = this.chart, dropdown = this.dropdown, baseAxis = chart.xAxis[0], actualRange = Math.round(baseAxis.max - baseAxis.min), hasNoData = !baseAxis.hasVisibleSeries, day = 24 * 36e5, unionExtremes = chart.scroller && chart.scroller.getUnionExtremes() || baseAxis, dataMin = unionExtremes.dataMin, dataMax = unionExtremes.dataMax, ytdExtremes = rangeSelector.getYTDExtremes(
                dataMax,
                dataMin,
                chart.time.useUTC
              ), ytdMin = ytdExtremes.min, ytdMax = ytdExtremes.max, selected = rangeSelector.selected, allButtonsEnabled = rangeSelector.options.allButtonsEnabled, buttons = rangeSelector.buttons;
              var selectedExists = isNumber(selected);
              rangeSelector.buttonOptions.forEach(function(rangeOptions, i) {
                var range = rangeOptions._range, type = rangeOptions.type, count = rangeOptions.count || 1, button = buttons[i], offsetRange = rangeOptions._offsetMax - rangeOptions._offsetMin, isSelected = i === selected, isTooGreatRange = range > dataMax - dataMin, isTooSmallRange = range < baseAxis.minRange;
                var state = 0, isYTDButNotSelected = false, isAllButAlreadyShowingAll = false, isSameRange = range === actualRange;
                if ((type === "month" || type === "year") && actualRange + 36e5 >= { month: 28, year: 365 }[type] * day * count - offsetRange && actualRange - 36e5 <= { month: 31, year: 366 }[type] * day * count + offsetRange) {
                  isSameRange = true;
                } else if (type === "ytd") {
                  isSameRange = ytdMax - ytdMin + offsetRange === actualRange;
                  isYTDButNotSelected = !isSelected;
                } else if (type === "all") {
                  isSameRange = baseAxis.max - baseAxis.min >= dataMax - dataMin;
                  isAllButAlreadyShowingAll = !isSelected && selectedExists && isSameRange;
                }
                var disable = !allButtonsEnabled && (isTooGreatRange || isTooSmallRange || isAllButAlreadyShowingAll || hasNoData);
                var select = isSelected && isSameRange || isSameRange && !selectedExists && !isYTDButNotSelected || isSelected && rangeSelector.frozenStates;
                if (disable) {
                  state = 3;
                } else if (select) {
                  selectedExists = true;
                  state = 2;
                }
                if (button.state !== state) {
                  button.setState(state);
                  if (dropdown) {
                    dropdown.options[i + 1].disabled = disable;
                    if (state === 2) {
                      dropdown.selectedIndex = i + 1;
                    }
                  }
                  if (state === 0 && selected === i) {
                    rangeSelector.setSelected();
                  }
                }
              });
            };
            RangeSelector2.prototype.computeButtonRange = function(rangeOptions) {
              var type = rangeOptions.type, count = rangeOptions.count || 1, fixedTimes = {
                millisecond: 1,
                second: 1e3,
                minute: 60 * 1e3,
                hour: 3600 * 1e3,
                day: 24 * 3600 * 1e3,
                week: 7 * 24 * 3600 * 1e3
              };
              if (fixedTimes[type]) {
                rangeOptions._range = fixedTimes[type] * count;
              } else if (type === "month" || type === "year") {
                rangeOptions._range = {
                  month: 30,
                  year: 365
                }[type] * 24 * 36e5 * count;
              }
              rangeOptions._offsetMin = pick(rangeOptions.offsetMin, 0);
              rangeOptions._offsetMax = pick(rangeOptions.offsetMax, 0);
              rangeOptions._range += rangeOptions._offsetMax - rangeOptions._offsetMin;
            };
            RangeSelector2.prototype.getInputValue = function(name) {
              var input = name === "min" ? this.minInput : this.maxInput;
              var options = this.chart.options.rangeSelector;
              var time = this.chart.time;
              if (input) {
                return (input.type === "text" && options.inputDateParser || this.defaultInputDateParser)(input.value, time.useUTC, time);
              }
              return 0;
            };
            RangeSelector2.prototype.setInputValue = function(name, inputTime) {
              var options = this.options, time = this.chart.time, input = name === "min" ? this.minInput : this.maxInput, dateBox = name === "min" ? this.minDateBox : this.maxDateBox;
              if (input) {
                var hcTimeAttr = input.getAttribute("data-hc-time");
                var updatedTime = defined(hcTimeAttr) ? Number(hcTimeAttr) : void 0;
                if (defined(inputTime)) {
                  var previousTime = updatedTime;
                  if (defined(previousTime)) {
                    input.setAttribute("data-hc-time-previous", previousTime);
                  }
                  input.setAttribute("data-hc-time", inputTime);
                  updatedTime = inputTime;
                }
                input.value = time.dateFormat(this.inputTypeFormats[input.type] || options.inputEditDateFormat, updatedTime);
                if (dateBox) {
                  dateBox.attr({
                    text: time.dateFormat(options.inputDateFormat, updatedTime)
                  });
                }
              }
            };
            RangeSelector2.prototype.setInputExtremes = function(name, min, max) {
              var input = name === "min" ? this.minInput : this.maxInput;
              if (input) {
                var format = this.inputTypeFormats[input.type];
                var time = this.chart.time;
                if (format) {
                  var newMin = time.dateFormat(
                    format,
                    min
                  );
                  if (input.min !== newMin) {
                    input.min = newMin;
                  }
                  var newMax = time.dateFormat(
                    format,
                    max
                  );
                  if (input.max !== newMax) {
                    input.max = newMax;
                  }
                }
              }
            };
            RangeSelector2.prototype.showInput = function(name) {
              var dateBox = name === "min" ? this.minDateBox : this.maxDateBox;
              var input = name === "min" ? this.minInput : this.maxInput;
              if (input && dateBox && this.inputGroup) {
                var isTextInput = input.type === "text";
                var _a = this.inputGroup, translateX = _a.translateX, translateY = _a.translateY;
                var inputBoxWidth = this.options.inputBoxWidth;
                css(input, {
                  width: isTextInput ? dateBox.width + (inputBoxWidth ? -2 : 20) + "px" : "auto",
                  height: isTextInput ? dateBox.height - 2 + "px" : "auto",
                  border: "2px solid silver"
                });
                if (isTextInput && inputBoxWidth) {
                  css(input, {
                    left: translateX + dateBox.x + "px",
                    top: translateY + "px"
                  });
                } else {
                  css(input, {
                    left: Math.min(Math.round(dateBox.x + translateX - (input.offsetWidth - dateBox.width) / 2), this.chart.chartWidth - input.offsetWidth) + "px",
                    top: translateY - (input.offsetHeight - dateBox.height) / 2 + "px"
                  });
                }
              }
            };
            RangeSelector2.prototype.hideInput = function(name) {
              var input = name === "min" ? this.minInput : this.maxInput;
              if (input) {
                css(input, {
                  top: "-9999em",
                  border: 0,
                  width: "1px",
                  height: "1px"
                });
              }
            };
            RangeSelector2.prototype.defaultInputDateParser = function(inputDate, useUTC, time) {
              var hasTimezone = function(str) {
                return str.length > 6 && (str.lastIndexOf("-") === str.length - 6 || str.lastIndexOf("+") === str.length - 6);
              };
              var input = inputDate.split("/").join("-").split(" ").join("T");
              if (input.indexOf("T") === -1) {
                input += "T00:00";
              }
              if (useUTC) {
                input += "Z";
              } else if (H.isSafari && !hasTimezone(input)) {
                var offset = new Date(input).getTimezoneOffset() / 60;
                input += offset <= 0 ? "+".concat(pad(-offset), ":00") : "-".concat(pad(offset), ":00");
              }
              var date = Date.parse(input);
              if (!isNumber(date)) {
                var parts = inputDate.split("-");
                date = Date.UTC(pInt(parts[0]), pInt(parts[1]) - 1, pInt(parts[2]));
              }
              if (time && useUTC && isNumber(date)) {
                date += time.getTimezoneOffset(date);
              }
              return date;
            };
            RangeSelector2.prototype.drawInput = function(name) {
              var _a = this, chart = _a.chart, div = _a.div, inputGroup = _a.inputGroup;
              var rangeSelector = this, chartStyle = chart.renderer.style || {}, renderer = chart.renderer, options = chart.options.rangeSelector, lang = defaultOptions.lang, isMin = name === "min";
              function updateExtremes() {
                var maxInput = rangeSelector.maxInput, minInput = rangeSelector.minInput, chartAxis = chart.xAxis[0], dataAxis = chart.scroller && chart.scroller.xAxis ? chart.scroller.xAxis : chartAxis, dataMin = dataAxis.dataMin, dataMax = dataAxis.dataMax;
                var value = rangeSelector.getInputValue(name);
                if (value !== Number(input.getAttribute("data-hc-time-previous")) && isNumber(value)) {
                  input.setAttribute("data-hc-time-previous", value);
                  if (isMin && maxInput && isNumber(dataMin)) {
                    if (value > Number(maxInput.getAttribute("data-hc-time"))) {
                      value = void 0;
                    } else if (value < dataMin) {
                      value = dataMin;
                    }
                  } else if (minInput && isNumber(dataMax)) {
                    if (value < Number(minInput.getAttribute("data-hc-time"))) {
                      value = void 0;
                    } else if (value > dataMax) {
                      value = dataMax;
                    }
                  }
                  if (typeof value !== "undefined") {
                    chartAxis.setExtremes(isMin ? value : chartAxis.min, isMin ? chartAxis.max : value, void 0, void 0, { trigger: "rangeSelectorInput" });
                  }
                }
              }
              var text = lang[isMin ? "rangeSelectorFrom" : "rangeSelectorTo"] || "";
              var label = renderer.label(text, 0).addClass("highcharts-range-label").attr({
                padding: text ? 2 : 0,
                height: text ? options.inputBoxHeight : 0
              }).add(inputGroup);
              var dateBox = renderer.label("", 0).addClass("highcharts-range-input").attr({
                padding: 2,
                width: options.inputBoxWidth,
                height: options.inputBoxHeight,
                "text-align": "center"
              }).on(
                "click",
                function() {
                  rangeSelector.showInput(name);
                  rangeSelector[name + "Input"].focus();
                }
              );
              if (!chart.styledMode) {
                dateBox.attr({
                  stroke: options.inputBoxBorderColor,
                  "stroke-width": 1
                });
              }
              dateBox.add(inputGroup);
              var input = createElement(
                "input",
                {
                  name,
                  className: "highcharts-range-selector"
                },
                void 0,
                div
              );
              input.setAttribute("type", preferredInputType(options.inputDateFormat || "%b %e, %Y"));
              if (!chart.styledMode) {
                label.css(merge(chartStyle, options.labelStyle));
                dateBox.css(merge({
                  color: "#333333"
                  /* Palette.neutralColor80 */
                }, chartStyle, options.inputStyle));
                css(input, extend({
                  position: "absolute",
                  border: 0,
                  boxShadow: "0 0 15px rgba(0,0,0,0.3)",
                  width: "1px",
                  height: "1px",
                  padding: 0,
                  textAlign: "center",
                  fontSize: chartStyle.fontSize,
                  fontFamily: chartStyle.fontFamily,
                  top: "-9999em"
                  // #4798
                }, options.inputStyle));
              }
              input.onfocus = function() {
                rangeSelector.showInput(name);
              };
              input.onblur = function() {
                if (input === H.doc.activeElement) {
                  updateExtremes();
                }
                rangeSelector.hideInput(name);
                rangeSelector.setInputValue(name);
                input.blur();
              };
              var keyDown = false;
              input.onchange = function() {
                if (!keyDown) {
                  updateExtremes();
                  rangeSelector.hideInput(name);
                  input.blur();
                }
              };
              input.onkeypress = function(event) {
                if (event.keyCode === 13) {
                  updateExtremes();
                }
              };
              input.onkeydown = function(event) {
                keyDown = true;
                if (event.keyCode === 38 || event.keyCode === 40) {
                  updateExtremes();
                }
              };
              input.onkeyup = function() {
                keyDown = false;
              };
              return { dateBox, input, label };
            };
            RangeSelector2.prototype.getPosition = function() {
              var chart = this.chart, options = chart.options.rangeSelector, top = options.verticalAlign === "top" ? chart.plotTop - chart.axisOffset[0] : 0;
              return {
                buttonTop: top + options.buttonPosition.y,
                inputTop: top + options.inputPosition.y - 10
              };
            };
            RangeSelector2.prototype.getYTDExtremes = function(dataMax, dataMin, useUTC) {
              var time = this.chart.time, now = new time.Date(dataMax), year = time.get(
                "FullYear",
                now
              ), startOfYear = useUTC ? time.Date.UTC(year, 0, 1) : (
                // eslint-disable-line new-cap
                +new time.Date(year, 0, 1)
              ), min = Math.max(
                dataMin,
                startOfYear
              ), ts = now.getTime();
              return {
                max: Math.min(dataMax || ts, ts),
                min
              };
            };
            RangeSelector2.prototype.render = function(min, max) {
              var chart = this.chart, renderer = chart.renderer, container = chart.container, chartOptions = chart.options, options = chartOptions.rangeSelector, inputsZIndex = pick(chartOptions.chart.style && chartOptions.chart.style.zIndex, 0) + 1, inputEnabled = options.inputEnabled, rendered = this.rendered;
              if (options.enabled === false) {
                return;
              }
              if (!rendered) {
                this.group = renderer.g("range-selector-group").attr({
                  zIndex: 7
                }).add();
                this.div = createElement("div", void 0, {
                  position: "relative",
                  height: 0,
                  zIndex: inputsZIndex
                });
                if (this.buttonOptions.length) {
                  this.renderButtons();
                }
                if (container.parentNode) {
                  container.parentNode.insertBefore(this.div, container);
                }
                if (inputEnabled) {
                  this.inputGroup = renderer.g("input-group").add(this.group);
                  var minElems = this.drawInput("min");
                  this.minDateBox = minElems.dateBox;
                  this.minLabel = minElems.label;
                  this.minInput = minElems.input;
                  var maxElems = this.drawInput("max");
                  this.maxDateBox = maxElems.dateBox;
                  this.maxLabel = maxElems.label;
                  this.maxInput = maxElems.input;
                }
              }
              if (inputEnabled) {
                this.setInputValue("min", min);
                this.setInputValue("max", max);
                var unionExtremes = chart.scroller && chart.scroller.getUnionExtremes() || chart.xAxis[0] || {};
                if (defined(unionExtremes.dataMin) && defined(unionExtremes.dataMax)) {
                  var minRange = chart.xAxis[0].minRange || 0;
                  this.setInputExtremes("min", unionExtremes.dataMin, Math.min(unionExtremes.dataMax, this.getInputValue("max")) - minRange);
                  this.setInputExtremes("max", Math.max(unionExtremes.dataMin, this.getInputValue("min")) + minRange, unionExtremes.dataMax);
                }
                if (this.inputGroup) {
                  var x_1 = 0;
                  [
                    this.minLabel,
                    this.minDateBox,
                    this.maxLabel,
                    this.maxDateBox
                  ].forEach(function(label) {
                    if (label) {
                      var width = label.getBBox().width;
                      if (width) {
                        label.attr({ x: x_1 });
                        x_1 += width + options.inputSpacing;
                      }
                    }
                  });
                }
              }
              this.alignElements();
              this.rendered = true;
            };
            RangeSelector2.prototype.renderButtons = function() {
              var _this = this;
              var _a = this, buttons = _a.buttons, chart = _a.chart, options = _a.options;
              var lang = defaultOptions.lang;
              var renderer = chart.renderer;
              var buttonTheme = merge(options.buttonTheme);
              var states = buttonTheme && buttonTheme.states;
              var width = buttonTheme.width || 28;
              delete buttonTheme.width;
              delete buttonTheme.states;
              this.buttonGroup = renderer.g("range-selector-buttons").add(this.group);
              var dropdown = this.dropdown = createElement(
                "select",
                void 0,
                {
                  position: "absolute",
                  width: "1px",
                  height: "1px",
                  padding: 0,
                  border: 0,
                  top: "-9999em",
                  cursor: "pointer",
                  opacity: 1e-4
                },
                this.div
              );
              addEvent(dropdown, "touchstart", function() {
                dropdown.style.fontSize = "16px";
              });
              [
                [H.isMS ? "mouseover" : "mouseenter"],
                [H.isMS ? "mouseout" : "mouseleave"],
                ["change", "click"]
              ].forEach(function(_a2) {
                var from = _a2[0], to = _a2[1];
                addEvent(dropdown, from, function() {
                  var button = buttons[_this.currentButtonIndex()];
                  if (button) {
                    fireEvent(button.element, to || from);
                  }
                });
              });
              this.zoomText = renderer.label(lang && lang.rangeSelectorZoom || "", 0).attr({
                padding: options.buttonTheme.padding,
                height: options.buttonTheme.height,
                paddingLeft: 0,
                paddingRight: 0
              }).add(this.buttonGroup);
              if (!this.chart.styledMode) {
                this.zoomText.css(options.labelStyle);
                buttonTheme["stroke-width"] = pick(buttonTheme["stroke-width"], 0);
              }
              createElement("option", {
                textContent: this.zoomText.textStr,
                disabled: true
              }, void 0, dropdown);
              this.buttonOptions.forEach(function(rangeOptions, i) {
                createElement("option", {
                  textContent: rangeOptions.title || rangeOptions.text
                }, void 0, dropdown);
                buttons[i] = renderer.button(rangeOptions.text, 0, 0, function(e) {
                  var buttonEvents = rangeOptions.events && rangeOptions.events.click;
                  var callDefaultEvent;
                  if (buttonEvents) {
                    callDefaultEvent = buttonEvents.call(rangeOptions, e);
                  }
                  if (callDefaultEvent !== false) {
                    _this.clickButton(i);
                  }
                  _this.isActive = true;
                }, buttonTheme, states && states.hover, states && states.select, states && states.disabled).attr({
                  "text-align": "center",
                  width
                }).add(_this.buttonGroup);
                if (rangeOptions.title) {
                  buttons[i].attr("title", rangeOptions.title);
                }
              });
            };
            RangeSelector2.prototype.alignElements = function() {
              var _this = this;
              var _a = this, buttonGroup = _a.buttonGroup, buttons = _a.buttons, chart = _a.chart, group = _a.group, inputGroup = _a.inputGroup, options = _a.options, zoomText = _a.zoomText;
              var chartOptions = chart.options;
              var navButtonOptions = chartOptions.exporting && chartOptions.exporting.enabled !== false && chartOptions.navigation && chartOptions.navigation.buttonOptions;
              var buttonPosition = options.buttonPosition, inputPosition = options.inputPosition, verticalAlign = options.verticalAlign;
              var getXOffsetForExportButton = function(group2, position) {
                if (navButtonOptions && _this.titleCollision(chart) && verticalAlign === "top" && position.align === "right" && position.y - group2.getBBox().height - 12 < (navButtonOptions.y || 0) + (navButtonOptions.height || 0) + chart.spacing[0]) {
                  return -40;
                }
                return 0;
              };
              var plotLeft = chart.plotLeft;
              if (group && buttonPosition && inputPosition) {
                var translateX = buttonPosition.x - chart.spacing[3];
                if (buttonGroup) {
                  this.positionButtons();
                  if (!this.initialButtonGroupWidth) {
                    var width_1 = 0;
                    if (zoomText) {
                      width_1 += zoomText.getBBox().width + 5;
                    }
                    buttons.forEach(function(button, i) {
                      width_1 += button.width;
                      if (i !== buttons.length - 1) {
                        width_1 += options.buttonSpacing;
                      }
                    });
                    this.initialButtonGroupWidth = width_1;
                  }
                  plotLeft -= chart.spacing[3];
                  this.updateButtonStates();
                  var xOffsetForExportButton_1 = getXOffsetForExportButton(
                    buttonGroup,
                    buttonPosition
                  );
                  this.alignButtonGroup(xOffsetForExportButton_1);
                  group.placed = buttonGroup.placed = chart.hasLoaded;
                }
                var xOffsetForExportButton = 0;
                if (inputGroup) {
                  xOffsetForExportButton = getXOffsetForExportButton(inputGroup, inputPosition);
                  if (inputPosition.align === "left") {
                    translateX = plotLeft;
                  } else if (inputPosition.align === "right") {
                    translateX = -Math.max(chart.axisOffset[1], -xOffsetForExportButton);
                  }
                  inputGroup.align({
                    y: inputPosition.y,
                    width: inputGroup.getBBox().width,
                    align: inputPosition.align,
                    // fix wrong getBBox() value on right align
                    x: inputPosition.x + translateX - 2
                  }, true, chart.spacingBox);
                  inputGroup.placed = chart.hasLoaded;
                }
                this.handleCollision(xOffsetForExportButton);
                group.align({
                  verticalAlign
                }, true, chart.spacingBox);
                var alignTranslateY = group.alignAttr.translateY;
                var groupHeight = group.getBBox().height + 20;
                var translateY = 0;
                if (verticalAlign === "bottom") {
                  var legendOptions = chart.legend && chart.legend.options;
                  var legendHeight = legendOptions && legendOptions.verticalAlign === "bottom" && legendOptions.enabled && !legendOptions.floating ? chart.legend.legendHeight + pick(legendOptions.margin, 10) : 0;
                  groupHeight = groupHeight + legendHeight - 20;
                  translateY = alignTranslateY - groupHeight - (options.floating ? 0 : options.y) - (chart.titleOffset ? chart.titleOffset[2] : 0) - 10;
                }
                if (verticalAlign === "top") {
                  if (options.floating) {
                    translateY = 0;
                  }
                  if (chart.titleOffset && chart.titleOffset[0]) {
                    translateY = chart.titleOffset[0];
                  }
                  translateY += chart.margin[0] - chart.spacing[0] || 0;
                } else if (verticalAlign === "middle") {
                  if (inputPosition.y === buttonPosition.y) {
                    translateY = alignTranslateY;
                  } else if (inputPosition.y || buttonPosition.y) {
                    if (inputPosition.y < 0 || buttonPosition.y < 0) {
                      translateY -= Math.min(inputPosition.y, buttonPosition.y);
                    } else {
                      translateY = alignTranslateY - groupHeight;
                    }
                  }
                }
                group.translate(options.x, options.y + Math.floor(translateY));
                var _b = this, minInput = _b.minInput, maxInput = _b.maxInput, dropdown = _b.dropdown;
                if (options.inputEnabled && minInput && maxInput) {
                  minInput.style.marginTop = group.translateY + "px";
                  maxInput.style.marginTop = group.translateY + "px";
                }
                if (dropdown) {
                  dropdown.style.marginTop = group.translateY + "px";
                }
              }
            };
            RangeSelector2.prototype.alignButtonGroup = function(xOffsetForExportButton, width) {
              var _a = this, chart = _a.chart, options = _a.options, buttonGroup = _a.buttonGroup, buttons = _a.buttons;
              var buttonPosition = options.buttonPosition;
              var plotLeft = chart.plotLeft - chart.spacing[3];
              var translateX = buttonPosition.x - chart.spacing[3];
              if (buttonPosition.align === "right") {
                translateX += xOffsetForExportButton - plotLeft;
              } else if (buttonPosition.align === "center") {
                translateX -= plotLeft / 2;
              }
              if (buttonGroup) {
                buttonGroup.align({
                  y: buttonPosition.y,
                  width: pick(width, this.initialButtonGroupWidth),
                  align: buttonPosition.align,
                  x: translateX
                }, true, chart.spacingBox);
              }
            };
            RangeSelector2.prototype.positionButtons = function() {
              var _a = this, buttons = _a.buttons, chart = _a.chart, options = _a.options, zoomText = _a.zoomText;
              var verb = chart.hasLoaded ? "animate" : "attr";
              var buttonPosition = options.buttonPosition;
              var plotLeft = chart.plotLeft;
              var buttonLeft = plotLeft;
              if (zoomText && zoomText.visibility !== "hidden") {
                zoomText[verb]({
                  x: pick(plotLeft + buttonPosition.x, plotLeft)
                });
                buttonLeft += buttonPosition.x + zoomText.getBBox().width + 5;
              }
              for (var i = 0, iEnd = this.buttonOptions.length; i < iEnd; ++i) {
                if (buttons[i].visibility !== "hidden") {
                  buttons[i][verb]({ x: buttonLeft });
                  buttonLeft += buttons[i].width + options.buttonSpacing;
                } else {
                  buttons[i][verb]({ x: plotLeft });
                }
              }
            };
            RangeSelector2.prototype.handleCollision = function(xOffsetForExportButton) {
              var _this = this;
              var _a = this, chart = _a.chart, buttonGroup = _a.buttonGroup, inputGroup = _a.inputGroup;
              var _b = this.options, buttonPosition = _b.buttonPosition, dropdown = _b.dropdown, inputPosition = _b.inputPosition;
              var maxButtonWidth = function() {
                var buttonWidth = 0;
                _this.buttons.forEach(function(button) {
                  var bBox = button.getBBox();
                  if (bBox.width > buttonWidth) {
                    buttonWidth = bBox.width;
                  }
                });
                return buttonWidth;
              };
              var groupsOverlap = function(buttonGroupWidth) {
                if (inputGroup && buttonGroup) {
                  var inputGroupX = inputGroup.alignAttr.translateX + inputGroup.alignOptions.x - xOffsetForExportButton + // getBBox for detecing left margin
                  inputGroup.getBBox().x + // 2px padding to not overlap input and label
                  2;
                  var inputGroupWidth = inputGroup.alignOptions.width;
                  var buttonGroupX = buttonGroup.alignAttr.translateX + buttonGroup.getBBox().x;
                  return buttonGroupX + buttonGroupWidth > inputGroupX && inputGroupX + inputGroupWidth > buttonGroupX && buttonPosition.y < inputPosition.y + inputGroup.getBBox().height;
                }
                return false;
              };
              var moveInputsDown = function() {
                if (inputGroup && buttonGroup) {
                  inputGroup.attr({
                    translateX: inputGroup.alignAttr.translateX + (chart.axisOffset[1] >= -xOffsetForExportButton ? 0 : -xOffsetForExportButton),
                    translateY: inputGroup.alignAttr.translateY + buttonGroup.getBBox().height + 10
                  });
                }
              };
              if (buttonGroup) {
                if (dropdown === "always") {
                  this.collapseButtons(xOffsetForExportButton);
                  if (groupsOverlap(maxButtonWidth())) {
                    moveInputsDown();
                  }
                  return;
                }
                if (dropdown === "never") {
                  this.expandButtons();
                }
              }
              if (inputGroup && buttonGroup) {
                if (inputPosition.align === buttonPosition.align || // 20 is minimal spacing between elements
                groupsOverlap(this.initialButtonGroupWidth + 20)) {
                  if (dropdown === "responsive") {
                    this.collapseButtons(xOffsetForExportButton);
                    if (groupsOverlap(maxButtonWidth())) {
                      moveInputsDown();
                    }
                  } else {
                    moveInputsDown();
                  }
                } else if (dropdown === "responsive") {
                  this.expandButtons();
                }
              } else if (buttonGroup && dropdown === "responsive") {
                if (this.initialButtonGroupWidth > chart.plotWidth) {
                  this.collapseButtons(xOffsetForExportButton);
                } else {
                  this.expandButtons();
                }
              }
            };
            RangeSelector2.prototype.collapseButtons = function(xOffsetForExportButton) {
              var _a = this, buttons = _a.buttons, buttonOptions = _a.buttonOptions, chart = _a.chart, dropdown = _a.dropdown, options = _a.options, zoomText = _a.zoomText;
              var userButtonTheme = chart.userOptions.rangeSelector && chart.userOptions.rangeSelector.buttonTheme || {};
              var getAttribs = function(text) {
                return {
                  text: text ? "" + text + " ▾" : "▾",
                  width: "auto",
                  paddingLeft: pick(
                    options.buttonTheme.paddingLeft,
                    userButtonTheme.padding,
                    8
                  ),
                  paddingRight: pick(
                    options.buttonTheme.paddingRight,
                    userButtonTheme.padding,
                    8
                  )
                };
              };
              if (zoomText) {
                zoomText.hide();
              }
              var hasActiveButton = false;
              buttonOptions.forEach(function(rangeOptions, i) {
                var button = buttons[i];
                if (button.state !== 2) {
                  button.hide();
                } else {
                  button.show();
                  button.attr(getAttribs(rangeOptions.text));
                  hasActiveButton = true;
                }
              });
              if (!hasActiveButton) {
                if (dropdown) {
                  dropdown.selectedIndex = 0;
                }
                buttons[0].show();
                buttons[0].attr(getAttribs(this.zoomText && this.zoomText.textStr));
              }
              var align = options.buttonPosition.align;
              this.positionButtons();
              if (align === "right" || align === "center") {
                this.alignButtonGroup(xOffsetForExportButton, buttons[this.currentButtonIndex()].getBBox().width);
              }
              this.showDropdown();
            };
            RangeSelector2.prototype.expandButtons = function() {
              var _a = this, buttons = _a.buttons, buttonOptions = _a.buttonOptions, options = _a.options, zoomText = _a.zoomText;
              this.hideDropdown();
              if (zoomText) {
                zoomText.show();
              }
              buttonOptions.forEach(function(rangeOptions, i) {
                var button = buttons[i];
                button.show();
                button.attr({
                  text: rangeOptions.text,
                  width: options.buttonTheme.width || 28,
                  paddingLeft: pick(options.buttonTheme.paddingLeft, "unset"),
                  paddingRight: pick(options.buttonTheme.paddingRight, "unset")
                });
                if (button.state < 2) {
                  button.setState(0);
                }
              });
              this.positionButtons();
            };
            RangeSelector2.prototype.currentButtonIndex = function() {
              var dropdown = this.dropdown;
              if (dropdown && dropdown.selectedIndex > 0) {
                return dropdown.selectedIndex - 1;
              }
              return 0;
            };
            RangeSelector2.prototype.showDropdown = function() {
              var _a = this, buttonGroup = _a.buttonGroup, buttons = _a.buttons, chart = _a.chart, dropdown = _a.dropdown;
              if (buttonGroup && dropdown) {
                var translateX = buttonGroup.translateX, translateY = buttonGroup.translateY;
                var bBox = buttons[this.currentButtonIndex()].getBBox();
                css(dropdown, {
                  left: chart.plotLeft + translateX + "px",
                  top: translateY + 0.5 + "px",
                  width: bBox.width + "px",
                  height: bBox.height + "px"
                });
                this.hasVisibleDropdown = true;
              }
            };
            RangeSelector2.prototype.hideDropdown = function() {
              var dropdown = this.dropdown;
              if (dropdown) {
                css(dropdown, {
                  top: "-9999em",
                  width: "1px",
                  height: "1px"
                });
                this.hasVisibleDropdown = false;
              }
            };
            RangeSelector2.prototype.getHeight = function() {
              var rangeSelector = this, options = rangeSelector.options, rangeSelectorGroup = rangeSelector.group, inputPosition = options.inputPosition, buttonPosition = options.buttonPosition, yPosition = options.y, buttonPositionY = buttonPosition.y, inputPositionY = inputPosition.y;
              var rangeSelectorHeight = 0;
              if (options.height) {
                return options.height;
              }
              this.alignElements();
              rangeSelectorHeight = rangeSelectorGroup ? (
                // 13px to keep back compatibility
                rangeSelectorGroup.getBBox(true).height + 13 + yPosition
              ) : 0;
              var minPosition = Math.min(
                inputPositionY,
                buttonPositionY
              );
              if (inputPositionY < 0 && buttonPositionY < 0 || inputPositionY > 0 && buttonPositionY > 0) {
                rangeSelectorHeight += Math.abs(minPosition);
              }
              return rangeSelectorHeight;
            };
            RangeSelector2.prototype.titleCollision = function(chart) {
              return !(chart.options.title.text || chart.options.subtitle.text);
            };
            RangeSelector2.prototype.update = function(options) {
              var chart = this.chart;
              merge(true, chart.options.rangeSelector, options);
              this.destroy();
              this.init(chart);
              this.render();
            };
            RangeSelector2.prototype.destroy = function() {
              var rSelector = this, minInput = rSelector.minInput, maxInput = rSelector.maxInput;
              if (rSelector.eventsToUnbind) {
                rSelector.eventsToUnbind.forEach(function(unbind) {
                  return unbind();
                });
                rSelector.eventsToUnbind = void 0;
              }
              destroyObjectProperties(rSelector.buttons);
              if (minInput) {
                minInput.onfocus = minInput.onblur = minInput.onchange = null;
              }
              if (maxInput) {
                maxInput.onfocus = maxInput.onblur = maxInput.onchange = null;
              }
              objectEach(rSelector, function(val, key) {
                if (val && key !== "chart") {
                  if (val instanceof SVGElement) {
                    val.destroy();
                  } else if (val instanceof window.HTMLElement) {
                    discardElement(val);
                  }
                }
                if (val !== RangeSelector2.prototype[key]) {
                  rSelector[key] = null;
                }
              }, this);
            };
            return RangeSelector2;
          })()
        );
        extend(RangeSelector.prototype, {
          /**
           * The default buttons for pre-selecting time frames.
           * @private
           */
          defaultButtons: [{
            type: "month",
            count: 1,
            text: "1m",
            title: "View 1 month"
          }, {
            type: "month",
            count: 3,
            text: "3m",
            title: "View 3 months"
          }, {
            type: "month",
            count: 6,
            text: "6m",
            title: "View 6 months"
          }, {
            type: "ytd",
            text: "YTD",
            title: "View year to date"
          }, {
            type: "year",
            count: 1,
            text: "1y",
            title: "View 1 year"
          }, {
            type: "all",
            text: "All",
            title: "View all"
          }],
          /**
           * The date formats to use when setting min, max and value on date inputs.
           * @private
           */
          inputTypeFormats: {
            "datetime-local": "%Y-%m-%dT%H:%M:%S",
            "date": "%Y-%m-%d",
            "time": "%H:%M:%S"
          }
        });
        "";
        return RangeSelector;
      });
      _registerModule(_modules, "Core/Axis/OrdinalAxis.js", [_modules["Core/Axis/Axis.js"], _modules["Core/Globals.js"], _modules["Core/Series/Series.js"], _modules["Core/Utilities.js"]], function(Axis, H, Series, U) {
        var addEvent = U.addEvent, correctFloat = U.correctFloat, css = U.css, defined = U.defined, error = U.error, pick = U.pick, timeUnits = U.timeUnits;
        var composedClasses = [];
        var OrdinalAxis;
        (function(OrdinalAxis2) {
          function compose(AxisClass, SeriesClass, ChartClass) {
            if (composedClasses.indexOf(AxisClass) === -1) {
              composedClasses.push(AxisClass);
              var axisProto = AxisClass.prototype;
              axisProto.getTimeTicks = getTimeTicks;
              axisProto.index2val = index2val;
              axisProto.lin2val = lin2val;
              axisProto.val2lin = val2lin;
              axisProto.ordinal2lin = axisProto.val2lin;
              addEvent(AxisClass, "afterInit", onAxisAfterInit);
              addEvent(AxisClass, "foundExtremes", onAxisFoundExtremes);
              addEvent(AxisClass, "afterSetScale", onAxisAfterSetScale);
              addEvent(AxisClass, "initialAxisTranslation", onAxisInitialAxisTranslation);
            }
            if (composedClasses.indexOf(ChartClass) === -1) {
              composedClasses.push(ChartClass);
              addEvent(ChartClass, "pan", onChartPan);
            }
            if (composedClasses.indexOf(SeriesClass) === -1) {
              composedClasses.push(SeriesClass);
              addEvent(SeriesClass, "updatedData", onSeriesUpdatedData);
            }
            return AxisClass;
          }
          OrdinalAxis2.compose = compose;
          function getTimeTicks(normalizedInterval, min, max, startOfWeek, positions, closestDistance, findHigherRanks) {
            if (positions === void 0) {
              positions = [];
            }
            if (closestDistance === void 0) {
              closestDistance = 0;
            }
            var higherRanks = {}, tickPixelIntervalOption = this.options.tickPixelInterval, time = this.chart.time, segmentStarts = [];
            var end, segmentPositions, hasCrossedHigherRank, info, outsideMax, start = 0, groupPositions = [], lastGroupPosition = -Number.MAX_VALUE;
            if (!this.options.ordinal && !this.options.breaks || !positions || positions.length < 3 || typeof min === "undefined") {
              return time.getTimeTicks.apply(time, arguments);
            }
            var posLength = positions.length;
            for (end = 0; end < posLength; end++) {
              outsideMax = end && positions[end - 1] > max;
              if (positions[end] < min) {
                start = end;
              }
              if (end === posLength - 1 || positions[end + 1] - positions[end] > closestDistance * 5 || outsideMax) {
                if (positions[end] > lastGroupPosition) {
                  segmentPositions = time.getTimeTicks(normalizedInterval, positions[start], positions[end], startOfWeek);
                  while (segmentPositions.length && segmentPositions[0] <= lastGroupPosition) {
                    segmentPositions.shift();
                  }
                  if (segmentPositions.length) {
                    lastGroupPosition = segmentPositions[segmentPositions.length - 1];
                  }
                  segmentStarts.push(groupPositions.length);
                  groupPositions = groupPositions.concat(segmentPositions);
                }
                start = end + 1;
              }
              if (outsideMax) {
                break;
              }
            }
            if (segmentPositions) {
              info = segmentPositions.info;
              if (findHigherRanks && info.unitRange <= timeUnits.hour) {
                end = groupPositions.length - 1;
                for (start = 1; start < end; start++) {
                  if (time.dateFormat("%d", groupPositions[start]) !== time.dateFormat("%d", groupPositions[start - 1])) {
                    higherRanks[groupPositions[start]] = "day";
                    hasCrossedHigherRank = true;
                  }
                }
                if (hasCrossedHigherRank) {
                  higherRanks[groupPositions[0]] = "day";
                }
                info.higherRanks = higherRanks;
              }
              info.segmentStarts = segmentStarts;
              groupPositions.info = info;
            } else {
              error(12, false, this.chart);
            }
            if (findHigherRanks && defined(tickPixelIntervalOption)) {
              var length_1 = groupPositions.length, translatedArr = [], distances = [];
              var itemToRemove = void 0, translated = void 0, lastTranslated = void 0, medianDistance = void 0, distance = void 0, i = length_1;
              while (i--) {
                translated = this.translate(groupPositions[i]);
                if (lastTranslated) {
                  distances[i] = lastTranslated - translated;
                }
                translatedArr[i] = lastTranslated = translated;
              }
              distances.sort();
              medianDistance = distances[Math.floor(distances.length / 2)];
              if (medianDistance < tickPixelIntervalOption * 0.6) {
                medianDistance = null;
              }
              i = groupPositions[length_1 - 1] > max ? length_1 - 1 : length_1;
              lastTranslated = void 0;
              while (i--) {
                translated = translatedArr[i];
                distance = Math.abs(lastTranslated - translated);
                if (lastTranslated && distance < tickPixelIntervalOption * 0.8 && (medianDistance === null || distance < medianDistance * 0.8)) {
                  if (higherRanks[groupPositions[i]] && !higherRanks[groupPositions[i + 1]]) {
                    itemToRemove = i + 1;
                    lastTranslated = translated;
                  } else {
                    itemToRemove = i;
                  }
                  groupPositions.splice(itemToRemove, 1);
                } else {
                  lastTranslated = translated;
                }
              }
            }
            return groupPositions;
          }
          function index2val(index) {
            var axis = this, ordinal = axis.ordinal, ordinalPositions = ordinal.positions;
            if (!ordinalPositions) {
              return index;
            }
            var i = ordinalPositions.length - 1, distance;
            if (index < 0) {
              index = ordinalPositions[0];
            } else if (index > i) {
              index = ordinalPositions[i];
            } else {
              i = Math.floor(index);
              distance = index - i;
            }
            if (typeof distance !== "undefined" && typeof ordinalPositions[i] !== "undefined") {
              return ordinalPositions[i] + (distance ? distance * (ordinalPositions[i + 1] - ordinalPositions[i]) : 0);
            }
            return index;
          }
          function lin2val(val) {
            var axis = this, ordinal = axis.ordinal, localMin = axis.old ? axis.old.min : axis.min, localA = axis.old ? axis.old.transA : axis.transA;
            var positions = ordinal.positions;
            if (!positions) {
              return val;
            }
            var pixelVal = (val - localMin) * localA + axis.minPixelPadding, isInside = pixelVal > 0 && pixelVal < axis.left + axis.len;
            if (!isInside) {
              if (!ordinal.extendedOrdinalPositions) {
                ordinal.extendedOrdinalPositions = ordinal.getExtendedPositions();
              }
              positions = ordinal.extendedOrdinalPositions;
            }
            if (positions && positions.length) {
              var index = ordinal.getIndexOfPoint(
                pixelVal,
                positions
              ), mantissa = correctFloat(index % 1);
              if (index >= 0 && index < positions.length - 1) {
                var leftNeighbour = positions[Math.floor(index)], rightNeighbour = positions[Math.ceil(index)], distance = rightNeighbour - leftNeighbour;
                return positions[Math.floor(index)] + mantissa * distance;
              }
              var positionsLength = positions.length, firstPositionsValue = positions[0], lastPositionsValue = positions[positionsLength - 1], slope = (lastPositionsValue - firstPositionsValue) / (positionsLength - 1);
              if (index < 0) {
                return firstPositionsValue + slope * index;
              }
              return lastPositionsValue + slope * (index - positionsLength);
            }
            return val;
          }
          function getIndexInArray(ordinalPositions, val) {
            var index = OrdinalAxis2.Additions.findIndexOf(
              ordinalPositions,
              val,
              true
            );
            if (ordinalPositions[index] === val) {
              return index;
            }
            var percent = (val - ordinalPositions[index]) / (ordinalPositions[index + 1] - ordinalPositions[index]);
            return index + percent;
          }
          function onAxisAfterInit() {
            var axis = this;
            if (!axis.ordinal) {
              axis.ordinal = new OrdinalAxis2.Additions(axis);
            }
          }
          function onAxisFoundExtremes() {
            var axis = this;
            if (axis.isXAxis && defined(axis.options.overscroll) && axis.max === axis.dataMax && // Panning is an execption. We don't want to apply
            // overscroll when panning over the dataMax
            (!axis.chart.mouseIsDown || axis.isInternal) && // Scrollbar buttons are the other execption:
            (!axis.eventArgs || axis.eventArgs && axis.eventArgs.trigger !== "navigator")) {
              axis.max += axis.options.overscroll;
              if (!axis.isInternal && defined(axis.userMin)) {
                axis.min += axis.options.overscroll;
              }
            }
          }
          function onAxisAfterSetScale() {
            var axis = this;
            if (axis.horiz && !axis.isDirty) {
              axis.isDirty = axis.isOrdinal && axis.chart.navigator && !axis.chart.navigator.adaptToUpdatedData;
            }
          }
          function onAxisInitialAxisTranslation() {
            var axis = this;
            if (axis.ordinal) {
              axis.ordinal.beforeSetTickPositions();
              axis.tickInterval = axis.ordinal.postProcessTickInterval(axis.tickInterval);
            }
          }
          function onChartPan(e) {
            var chart = this, xAxis = chart.xAxis[0], overscroll = xAxis.options.overscroll, chartX = e.originalEvent.chartX, panning = chart.options.chart.panning;
            var runBase = false;
            if (panning && panning.type !== "y" && xAxis.options.ordinal && xAxis.series.length) {
              var mouseDownX = chart.mouseDownX, extremes = xAxis.getExtremes(), dataMax = extremes.dataMax, min = extremes.min, max = extremes.max, hoverPoints = chart.hoverPoints, closestPointRange = xAxis.closestPointRange || xAxis.ordinal && xAxis.ordinal.overscrollPointsRange, pointPixelWidth = xAxis.translationSlope * (xAxis.ordinal.slope || closestPointRange), movedUnits = (mouseDownX - chartX) / pointPixelWidth, extendedOrdinalPositions = xAxis.ordinal.getExtendedPositions(), extendedAxis = {
                ordinal: {
                  positions: extendedOrdinalPositions,
                  extendedOrdinalPositions
                }
              }, index2val_1 = xAxis.index2val, val2lin_1 = xAxis.val2lin;
              var trimmedRange = void 0, ordinalPositions = void 0, searchAxisLeft = void 0, searchAxisRight = void 0;
              if (!extendedAxis.ordinal.positions) {
                runBase = true;
              } else if (Math.abs(movedUnits) > 1) {
                if (hoverPoints) {
                  hoverPoints.forEach(function(point) {
                    point.setState();
                  });
                }
                if (movedUnits < 0) {
                  searchAxisLeft = extendedAxis;
                  searchAxisRight = xAxis.ordinal.positions ? xAxis : extendedAxis;
                } else {
                  searchAxisLeft = xAxis.ordinal.positions ? xAxis : extendedAxis;
                  searchAxisRight = extendedAxis;
                }
                ordinalPositions = searchAxisRight.ordinal.positions;
                if (dataMax > ordinalPositions[ordinalPositions.length - 1]) {
                  ordinalPositions.push(dataMax);
                }
                chart.fixedRange = max - min;
                trimmedRange = xAxis.navigatorAxis.toFixedRange(void 0, void 0, index2val_1.apply(searchAxisLeft, [
                  val2lin_1.apply(searchAxisLeft, [min, true]) + movedUnits
                ]), index2val_1.apply(searchAxisRight, [
                  val2lin_1.apply(searchAxisRight, [max, true]) + movedUnits
                ]));
                if (trimmedRange.min >= Math.min(extremes.dataMin, min) && trimmedRange.max <= Math.max(dataMax, max) + overscroll) {
                  xAxis.setExtremes(trimmedRange.min, trimmedRange.max, true, false, { trigger: "pan" });
                }
                chart.mouseDownX = chartX;
                css(chart.container, { cursor: "move" });
              }
            } else {
              runBase = true;
            }
            if (runBase || panning && /y/.test(panning.type)) {
              if (overscroll) {
                xAxis.max = xAxis.dataMax + overscroll;
              }
            } else {
              e.preventDefault();
            }
          }
          function onSeriesUpdatedData() {
            var xAxis = this.xAxis;
            if (xAxis && xAxis.options.ordinal) {
              delete xAxis.ordinal.index;
              delete xAxis.ordinal.extendedOrdinalPositions;
            }
          }
          function val2lin(val, toIndex) {
            var axis = this, ordinal = axis.ordinal, ordinalPositions = ordinal.positions;
            var slope = ordinal.slope, extendedOrdinalPositions = ordinal.extendedOrdinalPositions;
            if (!ordinalPositions) {
              return val;
            }
            var ordinalLength = ordinalPositions.length;
            var ordinalIndex;
            if (ordinalPositions[0] <= val && ordinalPositions[ordinalLength - 1] >= val) {
              ordinalIndex = getIndexInArray(ordinalPositions, val);
            } else {
              if (!extendedOrdinalPositions) {
                extendedOrdinalPositions = ordinal.getExtendedPositions && ordinal.getExtendedPositions();
                ordinal.extendedOrdinalPositions = extendedOrdinalPositions;
              }
              if (!(extendedOrdinalPositions && extendedOrdinalPositions.length)) {
                return val;
              }
              var length_2 = extendedOrdinalPositions.length;
              if (!slope) {
                slope = (extendedOrdinalPositions[length_2 - 1] - extendedOrdinalPositions[0]) / length_2;
              }
              var originalPositionsReference = getIndexInArray(
                extendedOrdinalPositions,
                ordinalPositions[0]
              );
              if (val >= extendedOrdinalPositions[0] && val <= extendedOrdinalPositions[length_2 - 1]) {
                ordinalIndex = getIndexInArray(extendedOrdinalPositions, val) - originalPositionsReference;
              } else {
                if (val < extendedOrdinalPositions[0]) {
                  var diff = extendedOrdinalPositions[0] - val, approximateIndexOffset = diff / slope;
                  ordinalIndex = -originalPositionsReference - approximateIndexOffset;
                } else {
                  var diff = val - extendedOrdinalPositions[length_2 - 1], approximateIndexOffset = diff / slope;
                  ordinalIndex = approximateIndexOffset + length_2 - originalPositionsReference;
                }
              }
            }
            return toIndex ? ordinalIndex : slope * (ordinalIndex || 0) + ordinal.offset;
          }
          var Additions = (
            /** @class */
            (function() {
              function Additions2(axis) {
                this.index = {};
                this.axis = axis;
              }
              Additions2.prototype.beforeSetTickPositions = function() {
                var axis = this.axis, ordinal = axis.ordinal, extremes = axis.getExtremes(), min = extremes.min, max = extremes.max, hasBreaks = axis.isXAxis && !!axis.options.breaks, isOrdinal = axis.options.ordinal, ignoreHiddenSeries = axis.chart.options.chart.ignoreHiddenSeries;
                var len, uniqueOrdinalPositions, dist, minIndex, maxIndex, slope, i, ordinalPositions = [], overscrollPointsRange = Number.MAX_VALUE, useOrdinal = false, adjustOrdinalExtremesPoints = false, isBoosted = false;
                if (isOrdinal || hasBreaks) {
                  var distanceBetweenPoint_1 = 0;
                  axis.series.forEach(function(series, i2) {
                    uniqueOrdinalPositions = [];
                    if (i2 > 0 && series.options.id !== "highcharts-navigator-series" && series.processedXData.length > 1) {
                      adjustOrdinalExtremesPoints = distanceBetweenPoint_1 !== series.processedXData[1] - series.processedXData[0];
                    }
                    distanceBetweenPoint_1 = series.processedXData[1] - series.processedXData[0];
                    if (series.boosted) {
                      isBoosted = series.boosted;
                    }
                    if ((!ignoreHiddenSeries || series.visible !== false) && (series.takeOrdinalPosition !== false || hasBreaks)) {
                      ordinalPositions = ordinalPositions.concat(series.processedXData);
                      len = ordinalPositions.length;
                      ordinalPositions.sort(function(a, b) {
                        return a - b;
                      });
                      overscrollPointsRange = Math.min(overscrollPointsRange, pick(
                        // Check for a single-point series:
                        series.closestPointRange,
                        overscrollPointsRange
                      ));
                      if (len) {
                        i2 = 0;
                        while (i2 < len - 1) {
                          if (ordinalPositions[i2] !== ordinalPositions[i2 + 1]) {
                            uniqueOrdinalPositions.push(ordinalPositions[i2 + 1]);
                          }
                          i2++;
                        }
                        if (uniqueOrdinalPositions[0] !== ordinalPositions[0]) {
                          uniqueOrdinalPositions.unshift(ordinalPositions[0]);
                        }
                        ordinalPositions = uniqueOrdinalPositions;
                      }
                    }
                  });
                  if (adjustOrdinalExtremesPoints && isBoosted) {
                    ordinalPositions.pop();
                    ordinalPositions.shift();
                  }
                  len = ordinalPositions.length;
                  if (len > 2) {
                    dist = ordinalPositions[1] - ordinalPositions[0];
                    i = len - 1;
                    while (i-- && !useOrdinal) {
                      if (ordinalPositions[i + 1] - ordinalPositions[i] !== dist) {
                        useOrdinal = true;
                      }
                    }
                    if (!axis.options.keepOrdinalPadding && (ordinalPositions[0] - min > dist || max - ordinalPositions[ordinalPositions.length - 1] > dist)) {
                      useOrdinal = true;
                    }
                  } else if (axis.options.overscroll) {
                    if (len === 2) {
                      overscrollPointsRange = ordinalPositions[1] - ordinalPositions[0];
                    } else if (len === 1) {
                      overscrollPointsRange = axis.options.overscroll;
                      ordinalPositions = [
                        ordinalPositions[0],
                        ordinalPositions[0] + overscrollPointsRange
                      ];
                    } else {
                      overscrollPointsRange = ordinal.overscrollPointsRange;
                    }
                  }
                  if (useOrdinal || axis.forceOrdinal) {
                    if (axis.options.overscroll) {
                      ordinal.overscrollPointsRange = overscrollPointsRange;
                      ordinalPositions = ordinalPositions.concat(ordinal.getOverscrollPositions());
                    }
                    ordinal.positions = ordinalPositions;
                    minIndex = axis.ordinal2lin(
                      // #5979
                      Math.max(min, ordinalPositions[0]),
                      true
                    );
                    maxIndex = Math.max(axis.ordinal2lin(Math.min(max, ordinalPositions[ordinalPositions.length - 1]), true), 1);
                    ordinal.slope = slope = (max - min) / (maxIndex - minIndex);
                    ordinal.offset = min - minIndex * slope;
                  } else {
                    ordinal.overscrollPointsRange = pick(axis.closestPointRange, ordinal.overscrollPointsRange);
                    ordinal.positions = axis.ordinal.slope = ordinal.offset = void 0;
                  }
                }
                axis.isOrdinal = isOrdinal && useOrdinal;
                ordinal.groupIntervalFactor = null;
              };
              Additions2.findIndexOf = function(sortedArray, key, indirectSearch) {
                var start = 0, end = sortedArray.length - 1, middle;
                while (start < end) {
                  middle = Math.ceil((start + end) / 2);
                  if (sortedArray[middle] <= key) {
                    start = middle;
                  } else {
                    end = middle - 1;
                  }
                }
                if (sortedArray[start] === key) {
                  return start;
                }
                return !indirectSearch ? -1 : start;
              };
              Additions2.prototype.getExtendedPositions = function() {
                var ordinal = this, axis = ordinal.axis, axisProto = axis.constructor.prototype, chart = axis.chart, grouping = axis.series[0].currentDataGrouping, key = grouping ? grouping.count + grouping.unitName : "raw", overscroll = axis.options.overscroll, extremes = axis.getExtremes();
                var fakeAxis, fakeSeries = void 0, ordinalIndex = ordinal.index;
                if (!ordinalIndex) {
                  ordinalIndex = ordinal.index = {};
                }
                if (!ordinalIndex[key]) {
                  fakeAxis = {
                    series: [],
                    chart,
                    forceOrdinal: false,
                    getExtremes: function() {
                      return {
                        min: extremes.dataMin,
                        max: extremes.dataMax + overscroll
                      };
                    },
                    getGroupPixelWidth: axisProto.getGroupPixelWidth,
                    getTimeTicks: axisProto.getTimeTicks,
                    options: {
                      ordinal: true
                    },
                    ordinal: {
                      getGroupIntervalFactor: this.getGroupIntervalFactor
                    },
                    ordinal2lin: axisProto.ordinal2lin,
                    getIndexOfPoint: axisProto.getIndexOfPoint,
                    val2lin: axisProto.val2lin
                    // #2590
                  };
                  fakeAxis.ordinal.axis = fakeAxis;
                  axis.series.forEach(function(series) {
                    fakeSeries = {
                      xAxis: fakeAxis,
                      xData: series.xData.slice(),
                      chart,
                      destroyGroupedData: H.noop,
                      getProcessedData: Series.prototype.getProcessedData,
                      applyGrouping: Series.prototype.applyGrouping
                    };
                    fakeSeries.xData = fakeSeries.xData.concat(ordinal.getOverscrollPositions());
                    fakeSeries.options = {
                      dataGrouping: grouping ? {
                        firstAnchor: "firstPoint",
                        anchor: "middle",
                        lastAnchor: "lastPoint",
                        enabled: true,
                        forced: true,
                        // doesn't matter which, use the fastest
                        approximation: "open",
                        units: [[
                          grouping.unitName,
                          [grouping.count]
                        ]]
                      } : {
                        enabled: false
                      }
                    };
                    fakeAxis.series.push(fakeSeries);
                    series.processData.apply(fakeSeries);
                  });
                  if (fakeSeries.closestPointRange !== fakeSeries.basePointRange && fakeSeries.currentDataGrouping) {
                    fakeAxis.forceOrdinal = true;
                  }
                  axis.ordinal.beforeSetTickPositions.apply({ axis: fakeAxis });
                  ordinalIndex[key] = fakeAxis.ordinal.positions;
                }
                return ordinalIndex[key];
              };
              Additions2.prototype.getGroupIntervalFactor = function(xMin, xMax, series) {
                var ordinal = this, axis = ordinal.axis, processedXData = series.processedXData, len = processedXData.length, distances = [];
                var median, i, groupIntervalFactor = ordinal.groupIntervalFactor;
                if (!groupIntervalFactor) {
                  for (i = 0; i < len - 1; i++) {
                    distances[i] = processedXData[i + 1] - processedXData[i];
                  }
                  distances.sort(function(a, b) {
                    return a - b;
                  });
                  median = distances[Math.floor(len / 2)];
                  xMin = Math.max(xMin, processedXData[0]);
                  xMax = Math.min(xMax, processedXData[len - 1]);
                  ordinal.groupIntervalFactor = groupIntervalFactor = len * median / (xMax - xMin);
                }
                return groupIntervalFactor;
              };
              Additions2.prototype.getIndexOfPoint = function(val, ordinalArray) {
                var ordinal = this, axis = ordinal.axis, firstPointVal = ordinal.positions ? ordinal.positions[0] : 0;
                var firstPointX = axis.series[0].points && axis.series[0].points[0] && axis.series[0].points[0].plotX || axis.minPixelPadding;
                if (axis.series.length > 1) {
                  axis.series.forEach(function(series) {
                    if (series.points && defined(series.points[0]) && defined(series.points[0].plotX) && series.points[0].plotX < firstPointX && // #17128
                    series.points[0].plotX >= pick(axis.min, -Infinity)) {
                      firstPointX = series.points[0].plotX;
                    }
                  });
                }
                var ordinalPointPixelInterval = axis.translationSlope * (ordinal.slope || axis.closestPointRange || ordinal.overscrollPointsRange), shiftIndex = (val - firstPointX) / ordinalPointPixelInterval;
                return Additions2.findIndexOf(ordinalArray, firstPointVal) + shiftIndex;
              };
              Additions2.prototype.getOverscrollPositions = function() {
                var ordinal = this, axis = ordinal.axis, extraRange = axis.options.overscroll, distance = ordinal.overscrollPointsRange, positions = [], max = axis.dataMax;
                if (defined(distance)) {
                  while (max <= axis.dataMax + extraRange) {
                    max += distance;
                    positions.push(max);
                  }
                }
                return positions;
              };
              Additions2.prototype.postProcessTickInterval = function(tickInterval) {
                var ordinal = this, axis = ordinal.axis, ordinalSlope = ordinal.slope;
                var ret;
                if (ordinalSlope) {
                  if (!axis.options.breaks) {
                    ret = tickInterval / (ordinalSlope / axis.closestPointRange);
                  } else {
                    ret = axis.closestPointRange || tickInterval;
                  }
                } else {
                  ret = tickInterval;
                }
                return ret;
              };
              return Additions2;
            })()
          );
          OrdinalAxis2.Additions = Additions;
        })(OrdinalAxis || (OrdinalAxis = {}));
        return OrdinalAxis;
      });
      _registerModule(_modules, "Series/HLC/HLCPoint.js", [_modules["Core/Series/SeriesRegistry.js"]], function(SeriesRegistry) {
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
        var ColumnPoint = SeriesRegistry.seriesTypes.column.prototype.pointClass;
        var HLCPoint = (
          /** @class */
          (function(_super) {
            __extends(HLCPoint2, _super);
            function HLCPoint2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.close = void 0;
              _this.high = void 0;
              _this.low = void 0;
              _this.options = void 0;
              _this.plotClose = void 0;
              _this.series = void 0;
              return _this;
            }
            return HLCPoint2;
          })(ColumnPoint)
        );
        return HLCPoint;
      });
      _registerModule(_modules, "Series/HLC/HLCSeriesDefaults.js", [], function() {
        var HLCSeriesDefaults = {
          /**
           * The approximate pixel width of each group. If for example a series
           * with 30 points is displayed over a 600 pixel wide plot area, no
           * grouping is performed. If however the series contains so many points
           * that the spacing is less than the groupPixelWidth, Highcharts will
           * try to group it into appropriate groups so that each is more or less
           * two pixels wide. Defaults to `5`.
           *
           * @type      {number}
           * @default   5
           * @product   highstock
           * @apioption plotOptions.hlc.dataGrouping.groupPixelWidth
           */
          /**
           * @type      {Highcharts.DataGroupingApproximationValue|Function}
           * @default   hlc
           * @product   highstock
           * @apioption plotOptions.hlc.dataGrouping.approximation
           */
          /**
           * @default   close
           * @apioption plotOptions.hlc.colorKey
           */
          /**
           * The pixel width of the line/border. Defaults to `1`.
           *
           * @sample {highstock} stock/plotoptions/hlc-linewidth/
           *         A greater line width
           *
           * @type    {number}
           * @default 1
           * @product highstock
           *
           * @public
           */
          lineWidth: 1,
          tooltip: {
            pointFormat: '<span style="color:{point.color}">●</span> <b> {series.name}</b><br/>High: {point.high}<br/>Low: {point.low}<br/>Close: {point.close}<br/>'
          },
          /**
           * @type {number|null}
           */
          threshold: null,
          states: {
            /**
             * @extends plotOptions.column.states.hover
             * @product highstock
             */
            hover: {
              /**
               * The pixel width of the line representing the HLC point.
               *
               * @type    {number}
               * @default 3
               * @product highstock
               */
              lineWidth: 3
            }
          },
          /**
           * Determines which one of  `high`, `low`, `close` values should
           * be represented as `point.y`, which is later used to set dataLabel
           * position and [compare](#plotOptions.series.compare).
           *
           * @sample {highstock} stock/plotoptions/hlc-pointvalkey/
           *         Possible values
           *
           * @type       {string}
           * @default    close
           * @validvalue ["high", "low", "close"]
           * @product    highstock
           * @apioption  plotOptions.hlc.pointValKey
           */
          /**
           * @default   close
           * @apioption plotOptions.hlc.colorKey
           */
          stickyTracking: true
        };
        "";
        return HLCSeriesDefaults;
      });
      _registerModule(_modules, "Series/HLC/HLCSeries.js", [_modules["Series/HLC/HLCPoint.js"], _modules["Series/HLC/HLCSeriesDefaults.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(HLCPoint, HLCSeriesDefaults, SeriesRegistry, U) {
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
        var ColumnSeries = SeriesRegistry.seriesTypes.column;
        var extend = U.extend, merge = U.merge;
        var HLCSeries = (
          /** @class */
          (function(_super) {
            __extends(HLCSeries2, _super);
            function HLCSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.options = void 0;
              _this.points = void 0;
              _this.yData = void 0;
              return _this;
            }
            HLCSeries2.prototype.extendStem = function(path, halfStrokeWidth, value) {
              var start = path[0];
              var end = path[1];
              if (typeof start[2] === "number") {
                start[2] = Math.max(value + halfStrokeWidth, start[2]);
              }
              if (typeof end[2] === "number") {
                end[2] = Math.min(value - halfStrokeWidth, end[2]);
              }
            };
            HLCSeries2.prototype.getPointPath = function(point, graphic) {
              var strokeWidth = graphic.strokeWidth(), series = point.series, crispCorr = strokeWidth % 2 / 2, crispX = Math.round(point.plotX) - crispCorr, halfWidth = Math.round(point.shapeArgs.width / 2);
              var plotClose = point.plotClose;
              var path = [
                [
                  "M",
                  crispX,
                  Math.round(point.yBottom)
                ],
                [
                  "L",
                  crispX,
                  Math.round(point.plotHigh)
                ]
              ];
              if (point.close !== null) {
                plotClose = Math.round(point.plotClose) + crispCorr;
                path.push(["M", crispX, plotClose], ["L", crispX + halfWidth, plotClose]);
                series.extendStem(path, strokeWidth / 2, plotClose);
              }
              return path;
            };
            HLCSeries2.prototype.drawSinglePoint = function(point) {
              var series = point.series, chart = series.chart;
              var path, graphic = point.graphic;
              if (typeof point.plotY !== "undefined") {
                if (!graphic) {
                  point.graphic = graphic = chart.renderer.path().add(series.group);
                }
                if (!chart.styledMode) {
                  graphic.attr(series.pointAttribs(point, point.selected && "select"));
                }
                path = series.getPointPath(point, graphic);
                graphic[!graphic ? "attr" : "animate"]({ d: path }).addClass(point.getClassName(), true);
              }
            };
            HLCSeries2.prototype.drawPoints = function() {
              this.points.forEach(this.drawSinglePoint);
            };
            HLCSeries2.prototype.init = function() {
              _super.prototype.init.apply(this, arguments);
              this.options.stacking = void 0;
            };
            HLCSeries2.prototype.pointAttribs = function(point, state) {
              var attribs = _super.prototype.pointAttribs.call(
                this,
                point,
                state
              );
              delete attribs.fill;
              return attribs;
            };
            HLCSeries2.prototype.toYData = function(point) {
              return [point.high, point.low, point.close];
            };
            HLCSeries2.prototype.translate = function() {
              var series = this, yAxis = series.yAxis, names = this.pointArrayMap && this.pointArrayMap.slice() || [], translated = names.map(function(name) {
                return "plot".concat(name.charAt(0).toUpperCase() + name.slice(1));
              });
              translated.push("yBottom");
              names.push("low");
              _super.prototype.translate.apply(series);
              series.points.forEach(function(point) {
                names.forEach(function(name, i) {
                  var value = point[name];
                  if (value !== null) {
                    if (series.dataModify) {
                      value = series.dataModify.modifyValue(value);
                    }
                    point[translated[i]] = yAxis.toPixels(value, true);
                  }
                });
                point.tooltipPos[1] = point.plotHigh + yAxis.pos - series.chart.plotTop;
              });
            };
            HLCSeries2.defaultOptions = merge(ColumnSeries.defaultOptions, HLCSeriesDefaults);
            return HLCSeries2;
          })(ColumnSeries)
        );
        extend(HLCSeries.prototype, {
          pointClass: HLCPoint,
          animate: null,
          directTouch: false,
          pointArrayMap: ["high", "low", "close"],
          pointAttrToOptions: {
            stroke: "color",
            "stroke-width": "lineWidth"
          },
          pointValKey: "close"
        });
        SeriesRegistry.registerSeriesType("hlc", HLCSeries);
        return HLCSeries;
      });
      _registerModule(_modules, "Series/OHLC/OHLCPoint.js", [_modules["Core/Series/SeriesRegistry.js"]], function(SeriesRegistry) {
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
        var HLCSeries = SeriesRegistry.seriesTypes.hlc;
        var OHLCPoint = (
          /** @class */
          (function(_super) {
            __extends(OHLCPoint2, _super);
            function OHLCPoint2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.open = void 0;
              _this.options = void 0;
              _this.plotOpen = void 0;
              _this.series = void 0;
              return _this;
            }
            OHLCPoint2.prototype.getClassName = function() {
              return _super.prototype.getClassName.call(this) + (this.open < this.close ? " highcharts-point-up" : " highcharts-point-down");
            };
            OHLCPoint2.prototype.resolveUpColor = function() {
              if (this.open < this.close && !this.options.color && this.series.options.upColor) {
                this.color = this.series.options.upColor;
              }
            };
            OHLCPoint2.prototype.resolveColor = function() {
              _super.prototype.resolveColor.call(this);
              this.resolveUpColor();
            };
            OHLCPoint2.prototype.getZone = function() {
              var zone = _super.prototype.getZone.call(this);
              this.resolveUpColor();
              return zone;
            };
            OHLCPoint2.prototype.applyOptions = function() {
              _super.prototype.applyOptions.apply(this, arguments);
              if (this.resolveColor) {
                this.resolveColor();
              }
              return this;
            };
            return OHLCPoint2;
          })(HLCSeries.prototype.pointClass)
        );
        return OHLCPoint;
      });
      _registerModule(_modules, "Series/OHLC/OHLCSeriesDefaults.js", [], function() {
        var OHLCSeriesDefaults = {
          /**
           * @type      {Highcharts.DataGroupingApproximationValue|Function}
           * @default   ohlc
           * @product   highstock
           * @apioption plotOptions.ohlc.dataGrouping.approximation
           */
          /**
           * Determines which one of  `open`, `high`, `low`, `close` values should
           * be represented as `point.y`, which is later used to set dataLabel
           * position and [compare](#plotOptions.series.compare).
           *
           * @default    close
           * @validvalue ["open", "high", "low", "close"]
           * @product    highstock
           * @apioption  plotOptions.ohlc.pointValKey
           */
          /**
           * Line color for up points.
           *
           * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           * @product   highstock
           * @apioption plotOptions.ohlc.upColor
           */
          tooltip: {
            pointFormat: '<span style="color:{point.color}">●</span> <b> {series.name}</b><br/>Open: {point.open}<br/>High: {point.high}<br/>Low: {point.low}<br/>Close: {point.close}<br/>'
          }
        };
        "";
        return OHLCSeriesDefaults;
      });
      _registerModule(_modules, "Series/OHLC/OHLCSeries.js", [_modules["Series/OHLC/OHLCPoint.js"], _modules["Series/OHLC/OHLCSeriesDefaults.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(OHLCPoint, OHLCSeriesDefaults, SeriesRegistry, U) {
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
        var HLCSeries = SeriesRegistry.seriesTypes.hlc;
        var addEvent = U.addEvent, extend = U.extend, merge = U.merge;
        var composedMembers = [];
        function onSeriesAfterSetOptions(e) {
          var options = e.options, dataGrouping = options.dataGrouping;
          if (dataGrouping && options.useOhlcData && options.id !== "highcharts-navigator-series") {
            dataGrouping.approximation = "ohlc";
          }
        }
        function onSeriesInit(eventOptions) {
          var series = this, options = eventOptions.options;
          if (options.useOhlcData && options.id !== "highcharts-navigator-series") {
            extend(series, {
              pointValKey: OHLCSeries.prototype.pointValKey,
              // keys: ohlcProto.keys, // @todo potentially nonsense
              pointArrayMap: OHLCSeries.prototype.pointArrayMap,
              toYData: OHLCSeries.prototype.toYData
            });
          }
        }
        var OHLCSeries = (
          /** @class */
          (function(_super) {
            __extends(OHLCSeries2, _super);
            function OHLCSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.options = void 0;
              _this.points = void 0;
              return _this;
            }
            OHLCSeries2.compose = function(SeriesClass) {
              var _args = [];
              for (var _i = 1; _i < arguments.length; _i++) {
                _args[_i - 1] = arguments[_i];
              }
              if (composedMembers.indexOf(SeriesClass) === -1) {
                composedMembers.push(SeriesClass);
                addEvent(SeriesClass, "afterSetOptions", onSeriesAfterSetOptions);
                addEvent(SeriesClass, "init", onSeriesInit);
              }
            };
            OHLCSeries2.prototype.getPointPath = function(point, graphic) {
              var path = _super.prototype.getPointPath.call(
                this,
                point,
                graphic
              ), strokeWidth = graphic.strokeWidth(), crispCorr = strokeWidth % 2 / 2, crispX = Math.round(point.plotX) - crispCorr, halfWidth = Math.round(point.shapeArgs.width / 2);
              var plotOpen = point.plotOpen;
              if (point.open !== null) {
                plotOpen = Math.round(point.plotOpen) + crispCorr;
                path.push(["M", crispX, plotOpen], ["L", crispX - halfWidth, plotOpen]);
                _super.prototype.extendStem.call(this, path, strokeWidth / 2, plotOpen);
              }
              return path;
            };
            OHLCSeries2.prototype.pointAttribs = function(point, state) {
              var attribs = _super.prototype.pointAttribs.call(
                this,
                point,
                state
              ), options = this.options;
              delete attribs.fill;
              if (!point.options.color && options.upColor && point.open < point.close) {
                attribs.stroke = options.upColor;
              }
              return attribs;
            };
            OHLCSeries2.prototype.toYData = function(point) {
              return [point.open, point.high, point.low, point.close];
            };
            OHLCSeries2.defaultOptions = merge(HLCSeries.defaultOptions, OHLCSeriesDefaults);
            return OHLCSeries2;
          })(HLCSeries)
        );
        extend(OHLCSeries.prototype, {
          pointClass: OHLCPoint,
          pointArrayMap: ["open", "high", "low", "close"]
        });
        SeriesRegistry.registerSeriesType("ohlc", OHLCSeries);
        return OHLCSeries;
      });
      _registerModule(_modules, "Series/Candlestick/CandlestickSeriesDefaults.js", [_modules["Core/Defaults.js"], _modules["Core/Utilities.js"]], function(D, U) {
        var defaultOptions = D.defaultOptions;
        var merge = U.merge;
        var CandlestickSeriesDefaults = {
          /**
           * The specific line color for up candle sticks. The default is to
           * inherit the general `lineColor` setting.
           *
           * @sample {highstock} stock/plotoptions/candlestick-linecolor/
           *         Candlestick line colors
           *
           * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           * @since     1.3.6
           * @product   highstock
           * @apioption plotOptions.candlestick.upLineColor
           */
          states: {
            /**
             * @extends plotOptions.column.states.hover
             * @product highstock
             */
            hover: {
              /**
               * The pixel width of the line/border around the
               * candlestick.
               *
               * @product highstock
               */
              lineWidth: 2
            }
          },
          /**
           * @type    {number|null}
           * @product highstock
           */
          threshold: null,
          /**
               * The color of the line/border of the candlestick.
               *
               * In styled mode,
          the line stroke can be set with the
               * `.highcharts-candlestick-series .highcahrts-point` rule.
               *
               * @see [upLineColor](#plotOptions.candlestick.upLineColor)
               *
               * @sample {highstock} stock/plotoptions/candlestick-linecolor/
               *         Candlestick line colors
               *
               * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @default #000000
               * @product highstock
               */
          lineColor: "#000000",
          /**
               * The pixel width of the candlestick line/border. Defaults to `1`.
               *
               *
               * In styled mode,
          the line stroke width can be set with the
               * `.highcharts-candlestick-series .highcahrts-point` rule.
               *
               * @product highstock
               */
          lineWidth: 1,
          /**
               * The fill color of the candlestick when values are rising.
               *
               * In styled mode,
          the up color can be set with the
               * `.highcharts-candlestick-series .highcharts-point-up` rule.
               *
               * @sample {highstock} stock/plotoptions/candlestick-color/
               *         Custom colors
               * @sample {highstock} highcharts/css/candlestick/
               *         Colors in styled mode
               *
               * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @default #ffffff
               * @product highstock
              */
          upColor: "#ffffff",
          /**
           * @product highstock
           */
          stickyTracking: true
        };
        "";
        return CandlestickSeriesDefaults;
      });
      _registerModule(_modules, "Series/Candlestick/CandlestickSeries.js", [_modules["Series/Candlestick/CandlestickSeriesDefaults.js"], _modules["Core/Defaults.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(CandlestickSeriesDefaults, D, SeriesRegistry, U) {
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
        var defaultOptions = D.defaultOptions;
        var _a = SeriesRegistry.seriesTypes, ColumnSeries = _a.column, OHLCSeries = _a.ohlc;
        var merge = U.merge;
        var CandlestickSeries = (
          /** @class */
          (function(_super) {
            __extends(CandlestickSeries2, _super);
            function CandlestickSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.options = void 0;
              _this.points = void 0;
              return _this;
            }
            CandlestickSeries2.prototype.pointAttribs = function(point, state) {
              var attribs = ColumnSeries.prototype.pointAttribs.call(
                this,
                point,
                state
              ), options = this.options, isUp = point.open < point.close, stroke = options.lineColor || this.color, color = point.color || this.color;
              attribs["stroke-width"] = options.lineWidth;
              attribs.fill = point.options.color || (isUp ? options.upColor || color : color);
              attribs.stroke = point.options.lineColor || (isUp ? options.upLineColor || stroke : stroke);
              if (state) {
                var stateOptions = options.states[state];
                attribs.fill = stateOptions.color || attribs.fill;
                attribs.stroke = stateOptions.lineColor || attribs.stroke;
                attribs["stroke-width"] = stateOptions.lineWidth || attribs["stroke-width"];
              }
              return attribs;
            };
            CandlestickSeries2.prototype.drawPoints = function() {
              var series = this, points = series.points, chart = series.chart, reversedYAxis = series.yAxis.reversed;
              for (var _i = 0, points_1 = points; _i < points_1.length; _i++) {
                var point = points_1[_i];
                var graphic = point.graphic, plotOpen = void 0, plotClose = void 0, topBox = void 0, bottomBox = void 0, hasTopWhisker = void 0, hasBottomWhisker = void 0, crispCorr = void 0, crispX = void 0, path = void 0, halfWidth = void 0;
                var isNew = !graphic;
                if (typeof point.plotY !== "undefined") {
                  if (!graphic) {
                    point.graphic = graphic = chart.renderer.path().add(series.group);
                  }
                  if (!series.chart.styledMode) {
                    graphic.attr(series.pointAttribs(point, point.selected && "select")).shadow(series.options.shadow);
                  }
                  crispCorr = graphic.strokeWidth() % 2 / 2;
                  crispX = Math.round(point.plotX) - crispCorr;
                  plotOpen = point.plotOpen;
                  plotClose = point.plotClose;
                  topBox = Math.min(plotOpen, plotClose);
                  bottomBox = Math.max(plotOpen, plotClose);
                  halfWidth = Math.round(point.shapeArgs.width / 2);
                  hasTopWhisker = reversedYAxis ? bottomBox !== point.yBottom : Math.round(topBox) !== Math.round(point.plotHigh);
                  hasBottomWhisker = reversedYAxis ? Math.round(topBox) !== Math.round(point.plotHigh) : bottomBox !== point.yBottom;
                  topBox = Math.round(topBox) + crispCorr;
                  bottomBox = Math.round(bottomBox) + crispCorr;
                  path = [];
                  path.push(
                    ["M", crispX - halfWidth, bottomBox],
                    ["L", crispX - halfWidth, topBox],
                    ["L", crispX + halfWidth, topBox],
                    ["L", crispX + halfWidth, bottomBox],
                    ["Z"],
                    // Ensure a nice rectangle #2602
                    ["M", crispX, topBox],
                    [
                      "L",
                      // #460, #2094
                      crispX,
                      hasTopWhisker ? Math.round(reversedYAxis ? point.yBottom : point.plotHigh) : topBox
                    ],
                    ["M", crispX, bottomBox],
                    [
                      "L",
                      // #460, #2094
                      crispX,
                      hasBottomWhisker ? Math.round(reversedYAxis ? point.plotHigh : point.yBottom) : bottomBox
                    ]
                  );
                  graphic[isNew ? "attr" : "animate"]({ d: path }).addClass(point.getClassName(), true);
                }
              }
            };
            CandlestickSeries2.defaultOptions = merge(OHLCSeries.defaultOptions, defaultOptions.plotOptions, { tooltip: OHLCSeries.defaultOptions.tooltip }, CandlestickSeriesDefaults);
            return CandlestickSeries2;
          })(OHLCSeries)
        );
        SeriesRegistry.registerSeriesType("candlestick", CandlestickSeries);
        return CandlestickSeries;
      });
      _registerModule(_modules, "Series/Flags/FlagsPoint.js", [_modules["Core/Series/SeriesRegistry.js"], _modules["Core/Utilities.js"]], function(SeriesRegistry, U) {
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
        var ColumnPoint = SeriesRegistry.seriesTypes.column.prototype.pointClass;
        var isNumber = U.isNumber;
        var FlagsPoint = (
          /** @class */
          (function(_super) {
            __extends(FlagsPoint2, _super);
            function FlagsPoint2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.options = void 0;
              _this.series = void 0;
              _this.ttBelow = false;
              return _this;
            }
            FlagsPoint2.prototype.isValid = function() {
              return isNumber(this.y) || typeof this.y === "undefined";
            };
            FlagsPoint2.prototype.hasNewShapeType = function() {
              var shape = this.options.shape || this.series.options.shape;
              return this.graphic && shape && shape !== this.graphic.symbolKey;
            };
            return FlagsPoint2;
          })(ColumnPoint)
        );
        return FlagsPoint;
      });
      _registerModule(_modules, "Series/Flags/FlagsSeriesDefaults.js", [], function() {
        var FlagsSeriesDefaults = {
          /**
           * In case the flag is placed on a series, on what point key to place
           * it. Line and columns have one key, `y`. In range or OHLC-type series,
           * however, the flag can optionally be placed on the `open`, `high`,
           * `low` or `close` key.
           *
           * @sample {highstock} stock/plotoptions/flags-onkey/
           *         Range series, flag on high
           *
           * @type       {string}
           * @default    y
           * @since      4.2.2
           * @product    highstock
           * @validvalue ["y", "open", "high", "low", "close"]
           * @apioption  plotOptions.flags.onKey
           */
          /**
           * The id of the series that the flags should be drawn on. If no id
           * is given, the flags are drawn on the x axis.
           *
           * @sample {highstock} stock/plotoptions/flags/
           *         Flags on series and on x axis
           *
           * @type      {string}
           * @product   highstock
           * @apioption plotOptions.flags.onSeries
           */
          pointRange: 0,
          /**
           * Whether the flags are allowed to overlap sideways. If `false`, the
           * flags are moved sideways using an algorithm that seeks to place every
           * flag as close as possible to its original position.
           *
           * @sample {highstock} stock/plotoptions/flags-allowoverlapx
           *         Allow sideways overlap
           *
           * @since 6.0.4
           */
          allowOverlapX: false,
          /**
           * The shape of the marker. Can be one of "flag", "circlepin",
           * "squarepin", or an image of the format `url(/path-to-image.jpg)`.
           * Individual shapes can also be set for each point.
           *
           * @sample {highstock} stock/plotoptions/flags/
           *         Different shapes
           *
           * @type    {Highcharts.FlagsShapeValue}
           * @product highstock
           */
          shape: "flag",
          /**
           * When multiple flags in the same series fall on the same value, this
           * number determines the vertical offset between them.
           *
           * @sample {highstock} stock/plotoptions/flags-stackdistance/
           *         A greater stack distance
           *
           * @product highstock
           */
          stackDistance: 12,
          /**
           * Text alignment for the text inside the flag.
           *
           * @since      5.0.0
           * @product    highstock
           * @validvalue ["left", "center", "right"]
           */
          textAlign: "center",
          /**
           * Specific tooltip options for flag series. Flag series tooltips are
           * different from most other types in that a flag doesn't have a data
           * value, so the tooltip rather displays the `text` option for each
           * point.
           *
           * @extends   plotOptions.series.tooltip
           * @excluding changeDecimals, valueDecimals, valuePrefix, valueSuffix
           * @product   highstock
           */
          tooltip: {
            pointFormat: "{point.text}"
          },
          /**
           * @type {number|null}
           */
          threshold: null,
          /**
           * The text to display on each flag. This can be defined on series
           * level, or individually for each point. Defaults to `"A"`.
           *
           * @type      {string}
           * @default   A
           * @product   highstock
           * @apioption plotOptions.flags.title
           */
          /**
           * The y position of the top left corner of the flag relative to either
           * the series (if onSeries is defined), or the x axis. Defaults to
           * `-30`.
           *
           * @product highstock
           */
          y: -30,
          /**
           * Whether to use HTML to render the flag texts. Using HTML allows for
           * advanced formatting, images and reliable bi-directional text
           * rendering. Note that exported images won't respect the HTML, and that
           * HTML won't respect Z-index settings.
           *
           * @type      {boolean}
           * @default   false
           * @since     1.3
           * @product   highstock
           * @apioption plotOptions.flags.useHTML
           */
          /**
           * Fixed width of the flag's shape. By default, width is autocalculated
           * according to the flag's title.
           *
           * @sample {highstock} stock/demo/flags-shapes/
           *         Flags with fixed width
           *
           * @type      {number}
           * @product   highstock
           * @apioption plotOptions.flags.width
           */
          /**
           * Fixed height of the flag's shape. By default, height is
           * autocalculated according to the flag's title.
           *
           * @type      {number}
           * @product   highstock
           * @apioption plotOptions.flags.height
           */
          /**
           * The fill color for the flags.
           *
           * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           * @product highstock
           */
          fillColor: "#ffffff",
          /**
           * The color of the line/border of the flag.
           *
           * In styled mode, the stroke is set in the
           * `.highcharts-flag-series.highcharts-point` rule.
           *
           * @type      {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
           * @default   #000000
           * @product   highstock
           * @apioption plotOptions.flags.lineColor
           */
          /**
           * The pixel width of the flag's line/border.
           *
           * @product highstock
           */
          lineWidth: 1,
          states: {
            /**
             * @extends plotOptions.column.states.hover
             * @product highstock
             */
            hover: {
              /**
               * The color of the line/border of the flag.
               *
               * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @product highstock
               */
              lineColor: "#000000",
              /**
               * The fill or background color of the flag.
               *
               * @type    {Highcharts.ColorString|Highcharts.GradientColorObject|Highcharts.PatternObject}
               * @product highstock
               */
              fillColor: "#ccd6eb"
              /* Palette.highlightColor20 */
            }
          },
          /**
           * The text styles of the flag.
           *
           * In styled mode, the styles are set in the
           * `.highcharts-flag-series .highcharts-point` rule.
           *
           * @type    {Highcharts.CSSObject}
           * @default {"fontSize": "11px", "fontWeight": "bold"}
           * @product highstock
           */
          style: {
            /** @ignore-option */
            fontSize: "11px",
            /** @ignore-option */
            fontWeight: "bold"
          }
        };
        "";
        return FlagsSeriesDefaults;
      });
      _registerModule(_modules, "Series/Flags/FlagsSymbols.js", [_modules["Core/Renderer/RendererRegistry.js"]], function(RendererRegistry) {
        var FlagsSymbols;
        (function(FlagsSymbols2) {
          var modifiedMembers = [];
          function compose(SVGRendererClass) {
            if (modifiedMembers.indexOf(SVGRendererClass) === -1) {
              modifiedMembers.push(SVGRendererClass);
              var symbols = SVGRendererClass.prototype.symbols;
              symbols.flag = flag;
              createPinSymbol(symbols, "circle");
              createPinSymbol(symbols, "square");
            }
            var RendererClass = RendererRegistry.getRendererType();
            if (modifiedMembers.indexOf(RendererClass)) {
              modifiedMembers.push(RendererClass);
              var symbols = SVGRendererClass.prototype.symbols, vmlSymbols = RendererClass.prototype.symbols;
              vmlSymbols.circlepin = symbols.circlepin;
              vmlSymbols.flag = symbols.flag.bind(symbols);
              vmlSymbols.squarepin = symbols.squarepin;
            }
          }
          FlagsSymbols2.compose = compose;
          function flag(x, y, w, h, options) {
            var anchorX = options && options.anchorX || x, anchorY = options && options.anchorY || y;
            var path = this.circle(
              anchorX - 1,
              anchorY - 1,
              2,
              2
            );
            path.push(["M", anchorX, anchorY], ["L", x, y + h], ["L", x, y], ["L", x + w, y], ["L", x + w, y + h], ["L", x, y + h], ["Z"]);
            return path;
          }
          function createPinSymbol(symbols, shape) {
            symbols[shape + "pin"] = function(x, y, w, h, options) {
              var anchorX = options && options.anchorX, anchorY = options && options.anchorY;
              var path;
              if (shape === "circle" && h > w) {
                x -= Math.round((h - w) / 2);
                w = h;
              }
              path = symbols[shape](x, y, w, h);
              if (anchorX && anchorY) {
                var labelX = anchorX;
                if (shape === "circle") {
                  labelX = x + w / 2;
                } else {
                  var startSeg = path[0];
                  var endSeg = path[1];
                  if (startSeg[0] === "M" && endSeg[0] === "L") {
                    labelX = (startSeg[1] + endSeg[1]) / 2;
                  }
                }
                var labelY = y > anchorY ? y : y + h;
                path.push([
                  "M",
                  labelX,
                  labelY
                ], [
                  "L",
                  anchorX,
                  anchorY
                ]);
                path = path.concat(symbols.circle(anchorX - 1, anchorY - 1, 2, 2));
              }
              return path;
            };
          }
        })(FlagsSymbols || (FlagsSymbols = {}));
        return FlagsSymbols;
      });
      _registerModule(_modules, "Series/OnSeriesComposition.js", [_modules["Series/Column/ColumnSeries.js"], _modules["Core/Series/Series.js"], _modules["Core/Utilities.js"]], function(ColumnSeries, Series, U) {
        var columnProto = ColumnSeries.prototype;
        var seriesProto = Series.prototype;
        var defined = U.defined, stableSort = U.stableSort;
        var OnSeriesComposition;
        (function(OnSeriesComposition2) {
          var composedClasses = [];
          function compose(SeriesClass) {
            if (composedClasses.indexOf(SeriesClass) === -1) {
              composedClasses.push(SeriesClass);
              var seriesProto_1 = SeriesClass.prototype;
              seriesProto_1.getPlotBox = getPlotBox;
              seriesProto_1.translate = translate;
            }
            return SeriesClass;
          }
          OnSeriesComposition2.compose = compose;
          function getPlotBox(name) {
            return seriesProto.getPlotBox.call(this.options.onSeries && this.chart.get(this.options.onSeries) || this, name);
          }
          OnSeriesComposition2.getPlotBox = getPlotBox;
          function translate() {
            columnProto.translate.apply(this);
            var series = this, options = series.options, chart = series.chart, points = series.points, optionsOnSeries = options.onSeries, onSeries = optionsOnSeries && chart.get(optionsOnSeries), step = onSeries && onSeries.options.step, onData = onSeries && onSeries.points, inverted = chart.inverted, xAxis = series.xAxis, yAxis = series.yAxis;
            var cursor = points.length - 1, point, lastPoint, onKey = options.onKey || "y", i = onData && onData.length, xOffset = 0, leftPoint, lastX, rightPoint, currentDataGrouping, distanceRatio;
            if (onSeries && onSeries.visible && i) {
              xOffset = (onSeries.pointXOffset || 0) + (onSeries.barW || 0) / 2;
              currentDataGrouping = onSeries.currentDataGrouping;
              lastX = onData[i - 1].x + (currentDataGrouping ? currentDataGrouping.totalRange : 0);
              stableSort(points, function(a, b) {
                return a.x - b.x;
              });
              onKey = "plot" + onKey[0].toUpperCase() + onKey.substr(1);
              while (i-- && points[cursor]) {
                leftPoint = onData[i];
                point = points[cursor];
                point.y = leftPoint.y;
                if (leftPoint.x <= point.x && typeof leftPoint[onKey] !== "undefined") {
                  if (point.x <= lastX) {
                    point.plotY = leftPoint[onKey];
                    if (leftPoint.x < point.x && !step) {
                      rightPoint = onData[i + 1];
                      if (rightPoint && typeof rightPoint[onKey] !== "undefined") {
                        distanceRatio = (point.x - leftPoint.x) / (rightPoint.x - leftPoint.x);
                        point.plotY += distanceRatio * // the plotY distance
                        (rightPoint[onKey] - leftPoint[onKey]);
                        point.y += distanceRatio * (rightPoint.y - leftPoint.y);
                      }
                    }
                  }
                  cursor--;
                  i++;
                  if (cursor < 0) {
                    break;
                  }
                }
              }
            }
            points.forEach(function(point2, i2) {
              var stackIndex;
              point2.plotX += xOffset;
              if (typeof point2.plotY === "undefined" || inverted) {
                if (point2.plotX >= 0 && point2.plotX <= xAxis.len) {
                  if (inverted) {
                    point2.plotY = xAxis.translate(point2.x, 0, 1, 0, 1);
                    point2.plotX = defined(point2.y) ? yAxis.translate(point2.y, 0, 0, 0, 1) : 0;
                  } else {
                    point2.plotY = (xAxis.opposite ? 0 : series.yAxis.len) + xAxis.offset;
                  }
                } else {
                  point2.shapeArgs = {};
                }
              }
              lastPoint = points[i2 - 1];
              if (lastPoint && lastPoint.plotX === point2.plotX) {
                if (typeof lastPoint.stackIndex === "undefined") {
                  lastPoint.stackIndex = 0;
                }
                stackIndex = lastPoint.stackIndex + 1;
              }
              point2.stackIndex = stackIndex;
            });
            this.onSeries = onSeries;
          }
          OnSeriesComposition2.translate = translate;
        })(OnSeriesComposition || (OnSeriesComposition = {}));
        return OnSeriesComposition;
      });
      _registerModule(_modules, "Series/Flags/FlagsSeries.js", [_modules["Series/Flags/FlagsPoint.js"], _modules["Series/Flags/FlagsSeriesDefaults.js"], _modules["Series/Flags/FlagsSymbols.js"], _modules["Core/Globals.js"], _modules["Series/OnSeriesComposition.js"], _modules["Core/Renderer/RendererUtilities.js"], _modules["Core/Series/SeriesRegistry.js"], _modules["Core/Renderer/SVG/SVGElement.js"], _modules["Core/Utilities.js"]], function(FlagsPoint, FlagsSeriesDefaults, FlagsSymbols, H, OnSeriesComposition, R, SeriesRegistry, SVGElement, U) {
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
        var distribute = R.distribute;
        var Series = SeriesRegistry.series, ColumnSeries = SeriesRegistry.seriesTypes.column;
        var addEvent = U.addEvent, defined = U.defined, extend = U.extend, merge = U.merge, objectEach = U.objectEach, wrap = U.wrap;
        var FlagsSeries = (
          /** @class */
          (function(_super) {
            __extends(FlagsSeries2, _super);
            function FlagsSeries2() {
              var _this = _super !== null && _super.apply(
                this,
                arguments
              ) || this;
              _this.data = void 0;
              _this.options = void 0;
              _this.points = void 0;
              return _this;
            }
            FlagsSeries2.prototype.animate = function(init) {
              if (init) {
                this.setClip();
              }
            };
            FlagsSeries2.prototype.drawPoints = function() {
              var series = this, points = series.points, chart = series.chart, renderer = chart.renderer, inverted = chart.inverted, options = series.options, optionsY = options.y, yAxis = series.yAxis, boxesMap = {}, boxes = [];
              var plotX, plotY, shape, i, point, graphic, stackIndex, anchorY, attribs, outsideRight, centered;
              i = points.length;
              while (i--) {
                point = points[i];
                outsideRight = (inverted ? point.plotY : point.plotX) > series.xAxis.len;
                plotX = point.plotX;
                stackIndex = point.stackIndex;
                shape = point.options.shape || options.shape;
                plotY = point.plotY;
                if (typeof plotY !== "undefined") {
                  plotY = point.plotY + optionsY - (typeof stackIndex !== "undefined" && stackIndex * options.stackDistance);
                }
                point.anchorX = stackIndex ? void 0 : point.plotX;
                anchorY = stackIndex ? void 0 : point.plotY;
                centered = shape !== "flag";
                graphic = point.graphic;
                if (typeof plotY !== "undefined" && plotX >= 0 && !outsideRight) {
                  if (graphic && point.hasNewShapeType()) {
                    graphic = graphic.destroy();
                  }
                  if (!graphic) {
                    graphic = point.graphic = renderer.label("", null, null, shape, null, null, options.useHTML).addClass("highcharts-point").add(series.markerGroup);
                    if (point.graphic.div) {
                      point.graphic.div.point = point;
                    }
                    graphic.isNew = true;
                  }
                  graphic.attr({
                    align: centered ? "center" : "left",
                    width: options.width,
                    height: options.height,
                    "text-align": options.textAlign
                  });
                  if (!chart.styledMode) {
                    graphic.attr(series.pointAttribs(point)).css(merge(options.style, point.style)).shadow(options.shadow);
                  }
                  if (plotX > 0) {
                    plotX -= graphic.strokeWidth() % 2;
                  }
                  attribs = {
                    y: plotY,
                    anchorY
                  };
                  if (options.allowOverlapX) {
                    attribs.x = plotX;
                    attribs.anchorX = point.anchorX;
                  }
                  graphic.attr({
                    text: point.options.title || options.title || "A"
                  })[graphic.isNew ? "attr" : "animate"](attribs);
                  if (!options.allowOverlapX) {
                    if (!boxesMap[point.plotX]) {
                      boxesMap[point.plotX] = {
                        align: centered ? 0.5 : 0,
                        size: graphic.width,
                        target: plotX,
                        anchorX: plotX
                      };
                    } else {
                      boxesMap[point.plotX].size = Math.max(boxesMap[point.plotX].size, graphic.width);
                    }
                  }
                  point.tooltipPos = [
                    plotX,
                    plotY + yAxis.pos - chart.plotTop
                  ];
                } else if (graphic) {
                  point.graphic = graphic.destroy();
                }
              }
              if (!options.allowOverlapX) {
                var maxDistance_1 = 100;
                objectEach(boxesMap, function(box2) {
                  box2.plotX = box2.anchorX;
                  boxes.push(box2);
                  maxDistance_1 = Math.max(box2.size, maxDistance_1);
                });
                distribute(boxes, inverted ? yAxis.len : this.xAxis.len, maxDistance_1);
                for (var _i = 0, points_1 = points; _i < points_1.length; _i++) {
                  var point_1 = points_1[_i];
                  var plotX_1 = point_1.plotX, graphic_1 = point_1.graphic, box = graphic_1 && boxesMap[plotX_1];
                  if (box && graphic_1) {
                    if (!defined(box.pos)) {
                      graphic_1.hide().isNew = true;
                    } else {
                      graphic_1[graphic_1.isNew ? "attr" : "animate"]({
                        x: box.pos + (box.align || 0) * box.size,
                        anchorX: point_1.anchorX
                      }).show().isNew = false;
                    }
                  }
                }
              }
              if (options.useHTML && series.markerGroup) {
                wrap(series.markerGroup, "on", function(proceed) {
                  return SVGElement.prototype.on.apply(
                    // for HTML
                    // eslint-disable-next-line no-invalid-this
                    proceed.apply(this, [].slice.call(arguments, 1)),
                    // and for SVG
                    [].slice.call(arguments, 1)
                  );
                });
              }
            };
            FlagsSeries2.prototype.drawTracker = function() {
              var series = this, points = series.points;
              _super.prototype.drawTracker.call(this);
              var _loop_1 = function(point2) {
                var graphic = point2.graphic;
                if (graphic) {
                  if (point2.unbindMouseOver) {
                    point2.unbindMouseOver();
                  }
                  point2.unbindMouseOver = addEvent(graphic.element, "mouseover", function() {
                    if (point2.stackIndex > 0 && !point2.raised) {
                      point2._y = graphic.y;
                      graphic.attr({
                        y: point2._y - 8
                      });
                      point2.raised = true;
                    }
                    for (var _i2 = 0, points_3 = points; _i2 < points_3.length; _i2++) {
                      var otherPoint = points_3[_i2];
                      if (otherPoint !== point2 && otherPoint.raised && otherPoint.graphic) {
                        otherPoint.graphic.attr({
                          y: otherPoint._y
                        });
                        otherPoint.raised = false;
                      }
                    }
                  });
                }
              };
              for (var _i = 0, points_2 = points; _i < points_2.length; _i++) {
                var point = points_2[_i];
                _loop_1(point);
              }
            };
            FlagsSeries2.prototype.pointAttribs = function(point, state) {
              var options = this.options, color = point && point.color || this.color;
              var lineColor = options.lineColor, lineWidth = point && point.lineWidth, fill = point && point.fillColor || options.fillColor;
              if (state) {
                fill = options.states[state].fillColor;
                lineColor = options.states[state].lineColor;
                lineWidth = options.states[state].lineWidth;
              }
              return {
                fill: fill || color,
                stroke: lineColor || color,
                "stroke-width": lineWidth || options.lineWidth || 0
              };
            };
            FlagsSeries2.prototype.setClip = function() {
              Series.prototype.setClip.apply(this, arguments);
              if (this.options.clip !== false && this.sharedClipKey && this.markerGroup) {
                this.markerGroup.clip(this.chart.sharedClips[this.sharedClipKey]);
              }
            };
            FlagsSeries2.compose = FlagsSymbols.compose;
            FlagsSeries2.defaultOptions = merge(ColumnSeries.defaultOptions, FlagsSeriesDefaults);
            return FlagsSeries2;
          })(ColumnSeries)
        );
        OnSeriesComposition.compose(FlagsSeries);
        extend(FlagsSeries.prototype, {
          allowDG: false,
          forceCrop: true,
          invertible: false,
          noSharedTooltip: true,
          pointClass: FlagsPoint,
          sorted: false,
          takeOrdinalPosition: false,
          trackerGroups: ["markerGroup"],
          buildKDTree: noop,
          /**
           * Inherit the initialization from base Series.
           * @private
           */
          init: Series.prototype.init
        });
        SeriesRegistry.registerSeriesType("flags", FlagsSeries);
        "";
        return FlagsSeries;
      });
      _registerModule(_modules, "Core/Chart/StockChart.js", [_modules["Core/Axis/Axis.js"], _modules["Core/Chart/Chart.js"], _modules["Core/FormatUtilities.js"], _modules["Core/Defaults.js"], _modules["Stock/Navigator/NavigatorDefaults.js"], _modules["Stock/RangeSelector/RangeSelectorDefaults.js"], _modules["Stock/Scrollbar/ScrollbarDefaults.js"], _modules["Core/Series/Series.js"], _modules["Core/Renderer/SVG/SVGRenderer.js"], _modules["Core/Utilities.js"]], function(Axis, Chart, F, D, NavigatorDefaults, RangeSelectorDefaults, ScrollbarDefaults, Series, SVGRenderer, U) {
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
        var format = F.format;
        var getOptions = D.getOptions;
        var addEvent = U.addEvent, clamp = U.clamp, defined = U.defined, extend = U.extend, find = U.find, isNumber = U.isNumber, isString = U.isString, merge = U.merge, pick = U.pick, splat = U.splat;
        var StockChart = (
          /** @class */
          (function(_super) {
            __extends(StockChart2, _super);
            function StockChart2() {
              return _super !== null && _super.apply(this, arguments) || this;
            }
            StockChart2.prototype.init = function(userOptions, callback) {
              var defaultOptions = getOptions(), xAxisOptions = userOptions.xAxis, yAxisOptions = userOptions.yAxis, navigatorEnabled = pick(
                userOptions.navigator && userOptions.navigator.enabled,
                NavigatorDefaults.enabled,
                true
              );
              userOptions.xAxis = userOptions.yAxis = void 0;
              var options = merge(
                {
                  chart: {
                    panning: {
                      enabled: true,
                      type: "x"
                    },
                    zooming: {
                      pinchType: "x"
                    }
                  },
                  navigator: {
                    enabled: navigatorEnabled
                  },
                  scrollbar: {
                    // #4988 - check if setOptions was called
                    enabled: pick(
                      ScrollbarDefaults.enabled,
                      true
                    )
                  },
                  rangeSelector: {
                    // #4988 - check if setOptions was called
                    enabled: pick(
                      RangeSelectorDefaults.rangeSelector.enabled,
                      true
                    )
                  },
                  title: {
                    text: null
                  },
                  tooltip: {
                    split: pick(
                      defaultOptions.tooltip.split,
                      true
                    ),
                    crosshairs: true
                  },
                  legend: {
                    enabled: false
                  }
                },
                userOptions,
                // user's options
                {
                  isStock: true
                  // internal flag
                }
              );
              userOptions.xAxis = xAxisOptions;
              userOptions.yAxis = yAxisOptions;
              options.xAxis = splat(userOptions.xAxis || {}).map(function(xAxisOptions2, i) {
                return merge(
                  getDefaultAxisOptions("xAxis", xAxisOptions2),
                  defaultOptions.xAxis,
                  // #3802
                  // #7690
                  defaultOptions.xAxis && defaultOptions.xAxis[i],
                  xAxisOptions2,
                  // user options
                  getForcedAxisOptions("xAxis", userOptions)
                );
              });
              options.yAxis = splat(userOptions.yAxis || {}).map(function(yAxisOptions2, i) {
                return merge(
                  getDefaultAxisOptions("yAxis", yAxisOptions2),
                  defaultOptions.yAxis,
                  // #3802
                  // #7690
                  defaultOptions.yAxis && defaultOptions.yAxis[i],
                  yAxisOptions2
                  // user options
                );
              });
              _super.prototype.init.call(this, options, callback);
            };
            StockChart2.prototype.createAxis = function(type, options) {
              options.axis = merge(getDefaultAxisOptions(type, options.axis), options.axis, getForcedAxisOptions(type, this.userOptions));
              return _super.prototype.createAxis.call(this, type, options);
            };
            return StockChart2;
          })(Chart)
        );
        (function(StockChart2) {
          function stockChart(a, b, c) {
            return new StockChart2(a, b, c);
          }
          StockChart2.stockChart = stockChart;
        })(StockChart || (StockChart = {}));
        function getDefaultAxisOptions(type, options) {
          if (type === "xAxis") {
            return {
              minPadding: 0,
              maxPadding: 0,
              overscroll: 0,
              ordinal: true,
              title: {
                text: null
              },
              labels: {
                overflow: "justify"
              },
              showLastLabel: true
            };
          }
          if (type === "yAxis") {
            return {
              labels: {
                y: -2
              },
              opposite: pick(options.opposite, true),
              showLastLabel: !!// #6104, show last label by default for category axes
              (options.categories || options.type === "category"),
              title: {
                text: null
              }
            };
          }
          return {};
        }
        function getForcedAxisOptions(type, chartOptions) {
          if (type === "xAxis") {
            var navigatorEnabled = pick(
              chartOptions.navigator && chartOptions.navigator.enabled,
              NavigatorDefaults.enabled,
              true
            );
            var axisOptions = {
              type: "datetime",
              categories: void 0
            };
            if (navigatorEnabled) {
              axisOptions.startOnTick = false;
              axisOptions.endOnTick = false;
            }
            return axisOptions;
          }
          return {};
        }
        addEvent(Series, "setOptions", function(e) {
          var overrides;
          if (this.chart.options.isStock) {
            if (this.is("column") || this.is("columnrange")) {
              overrides = {
                borderWidth: 0,
                shadow: false
              };
            } else if (!this.is("scatter") && !this.is("sma")) {
              overrides = {
                marker: {
                  enabled: false,
                  radius: 2
                }
              };
            }
            if (overrides) {
              e.plotOptions[this.type] = merge(e.plotOptions[this.type], overrides);
            }
          }
        });
        addEvent(Axis, "autoLabelAlign", function(e) {
          var chart = this.chart, options = this.options, panes = chart._labelPanes = chart._labelPanes || {}, key, labelOptions = this.options.labels;
          if (this.chart.options.isStock && this.coll === "yAxis") {
            key = options.top + "," + options.height;
            if (!panes[key] && labelOptions.enabled) {
              if (labelOptions.x === 15) {
                labelOptions.x = 0;
              }
              if (typeof labelOptions.align === "undefined") {
                labelOptions.align = "right";
              }
              panes[key] = this;
              e.align = "right";
              e.preventDefault();
            }
          }
        });
        addEvent(Axis, "destroy", function() {
          var chart = this.chart, key = this.options && this.options.top + "," + this.options.height;
          if (key && chart._labelPanes && chart._labelPanes[key] === this) {
            delete chart._labelPanes[key];
          }
        });
        addEvent(Axis, "getPlotLinePath", function(e) {
          var axis = this, series = this.isLinked && !this.series ? this.linkedParent.series : this.series, chart = axis.chart, renderer = chart.renderer, axisLeft = axis.left, axisTop = axis.top, x1, y1, x2, y2, result = [], axes = [], axes2, uniqueAxes, translatedValue = e.translatedValue, value = e.value, force = e.force, transVal;
          function getAxis(coll) {
            var otherColl = coll === "xAxis" ? "yAxis" : "xAxis", opt = axis.options[otherColl];
            if (isNumber(opt)) {
              return [chart[otherColl][opt]];
            }
            if (isString(opt)) {
              return [chart.get(opt)];
            }
            return series.map(function(s) {
              return s[otherColl];
            });
          }
          if (
            // For stock chart, by default render paths across the panes
            // except the case when `acrossPanes` is disabled by user (#6644)
            chart.options.isStock && e.acrossPanes !== false && // Ignore in case of colorAxis or zAxis. #3360, #3524, #6720
            axis.coll === "xAxis" || axis.coll === "yAxis"
          ) {
            e.preventDefault();
            axes = getAxis(axis.coll);
            axes2 = axis.isXAxis ? chart.yAxis : chart.xAxis;
            axes2.forEach(function(A) {
              if (defined(A.options.id) ? A.options.id.indexOf("navigator") === -1 : true) {
                var a = A.isXAxis ? "yAxis" : "xAxis", rax = defined(A.options[a]) ? chart[a][A.options[a]] : chart[a][0];
                if (axis === rax) {
                  axes.push(A);
                }
              }
            });
            uniqueAxes = axes.length ? [] : [axis.isXAxis ? chart.yAxis[0] : chart.xAxis[0]];
            axes.forEach(function(axis2) {
              if (uniqueAxes.indexOf(axis2) === -1 && // Do not draw on axis which overlap completely. #5424
              !find(uniqueAxes, function(unique) {
                return unique.pos === axis2.pos && unique.len === axis2.len;
              })) {
                uniqueAxes.push(axis2);
              }
            });
            transVal = pick(translatedValue, axis.translate(value, void 0, void 0, e.old));
            if (isNumber(transVal)) {
              if (axis.horiz) {
                uniqueAxes.forEach(function(axis2) {
                  var skip;
                  y1 = axis2.pos;
                  y2 = y1 + axis2.len;
                  x1 = x2 = Math.round(transVal + axis.transB);
                  if (force !== "pass" && (x1 < axisLeft || x1 > axisLeft + axis.width)) {
                    if (force) {
                      x1 = x2 = clamp(x1, axisLeft, axisLeft + axis.width);
                    } else {
                      skip = true;
                    }
                  }
                  if (!skip) {
                    result.push(["M", x1, y1], ["L", x2, y2]);
                  }
                });
              } else {
                uniqueAxes.forEach(function(axis2) {
                  var skip;
                  x1 = axis2.pos;
                  x2 = x1 + axis2.len;
                  y1 = y2 = Math.round(axisTop + axis.height - transVal);
                  if (force !== "pass" && (y1 < axisTop || y1 > axisTop + axis.height)) {
                    if (force) {
                      y1 = y2 = clamp(y1, axisTop, axisTop + axis.height);
                    } else {
                      skip = true;
                    }
                  }
                  if (!skip) {
                    result.push(["M", x1, y1], ["L", x2, y2]);
                  }
                });
              }
            }
            e.path = result.length > 0 ? renderer.crispPolyLine(result, e.lineWidth || 1) : (
              // #3557 getPlotLinePath in regular Highcharts also returns null
              null
            );
          }
        });
        SVGRenderer.prototype.crispPolyLine = function(points, width) {
          for (var i = 0; i < points.length; i = i + 2) {
            var start = points[i], end = points[i + 1];
            if (start[1] === end[1]) {
              start[1] = end[1] = Math.round(start[1]) - width % 2 / 2;
            }
            if (start[2] === end[2]) {
              start[2] = end[2] = Math.round(start[2]) + width % 2 / 2;
            }
          }
          return points;
        };
        addEvent(Axis, "afterHideCrosshair", function() {
          if (this.crossLabel) {
            this.crossLabel = this.crossLabel.hide();
          }
        });
        addEvent(Axis, "afterDrawCrosshair", function(event) {
          if (!this.crosshair || !this.crosshair.label || !this.crosshair.label.enabled || !this.cross || !isNumber(this.min) || !isNumber(this.max)) {
            return;
          }
          var chart = this.chart, log = this.logarithmic, options = this.crosshair.label, horiz = this.horiz, opposite = this.opposite, left = this.left, top = this.top, crossLabel = this.crossLabel, posx, posy, crossBox, formatOption = options.format, formatFormat = "", limit, align, tickInside = this.options.tickPosition === "inside", snap = this.crosshair.snap !== false, offset = 0, e = event.e || this.cross && this.cross.e, point = event.point, min = this.min, max = this.max;
          if (log) {
            min = log.lin2log(min);
            max = log.lin2log(max);
          }
          align = horiz ? "center" : opposite ? this.labelAlign === "right" ? "right" : "left" : this.labelAlign === "left" ? "left" : "center";
          if (!crossLabel) {
            crossLabel = this.crossLabel = chart.renderer.label("", 0, void 0, options.shape || "callout").addClass("highcharts-crosshair-label highcharts-color-" + (point && point.series ? point.series.colorIndex : this.series[0] && this.series[0].colorIndex)).attr({
              align: options.align || align,
              padding: pick(options.padding, 8),
              r: pick(options.borderRadius, 3),
              zIndex: 2
            }).add(this.labelGroup);
            if (!chart.styledMode) {
              crossLabel.attr({
                fill: options.backgroundColor || point && point.series && point.series.color || // #14888
                "#666666",
                stroke: options.borderColor || "",
                "stroke-width": options.borderWidth || 0
              }).css(extend({
                color: "#ffffff",
                fontWeight: "normal",
                fontSize: "11px",
                textAlign: "center"
              }, options.style || {}));
            }
          }
          if (horiz) {
            posx = snap ? (point.plotX || 0) + left : e.chartX;
            posy = top + (opposite ? 0 : this.height);
          } else {
            posx = opposite ? this.width + left : 0;
            posy = snap ? (point.plotY || 0) + top : e.chartY;
          }
          if (!formatOption && !options.formatter) {
            if (this.dateTime) {
              formatFormat = "%b %d, %Y";
            }
            formatOption = "{value" + (formatFormat ? ":" + formatFormat : "") + "}";
          }
          var value = snap ? this.isXAxis ? point.x : point.y : this.toValue(horiz ? e.chartX : e.chartY);
          var isInside = point && point.series ? point.series.isPointInside(point) : isNumber(value) && value > min && value < max;
          var text = "";
          if (formatOption) {
            text = format(formatOption, { value }, chart);
          } else if (options.formatter && isNumber(value)) {
            text = options.formatter.call(this, value);
          }
          crossLabel.attr({
            text,
            x: posx,
            y: posy,
            visibility: isInside ? "inherit" : "hidden"
          });
          crossBox = crossLabel.getBBox();
          if (isNumber(crossLabel.y)) {
            if (horiz) {
              if (tickInside && !opposite || !tickInside && opposite) {
                posy = crossLabel.y - crossBox.height;
              }
            } else {
              posy = crossLabel.y - crossBox.height / 2;
            }
          }
          if (horiz) {
            limit = {
              left: left - crossBox.x,
              right: left + this.width - crossBox.x
            };
          } else {
            limit = {
              left: this.labelAlign === "left" ? left : 0,
              right: this.labelAlign === "right" ? left + this.width : chart.chartWidth
            };
          }
          if (crossLabel.translateX < limit.left) {
            offset = limit.left - crossLabel.translateX;
          }
          if (crossLabel.translateX + crossBox.width >= limit.right) {
            offset = -(crossLabel.translateX + crossBox.width - limit.right);
          }
          crossLabel.attr({
            x: posx + offset,
            y: posy,
            // First set x and y, then anchorX and anchorY, when box is actually
            // calculated, #5702
            anchorX: horiz ? posx : this.opposite ? 0 : chart.chartWidth,
            anchorY: horiz ? this.opposite ? chart.chartHeight : 0 : posy + crossBox.height / 2
          });
        });
        Series.prototype.forceCropping = function() {
          var chart = this.chart, options = this.options, dataGroupingOptions = options.dataGrouping, groupingEnabled = this.allowDG !== false && dataGroupingOptions && pick(
            dataGroupingOptions.enabled,
            chart.options.isStock
          );
          return groupingEnabled;
        };
        addEvent(Chart, "update", function(e) {
          var options = e.options;
          if ("scrollbar" in options && this.navigator) {
            merge(true, this.options.scrollbar, options.scrollbar);
            this.navigator.update({});
            delete options.scrollbar;
          }
        });
        return StockChart;
      });
      _registerModule(_modules, "masters/modules/stock.src.js", [_modules["Core/Globals.js"], _modules["Series/DataModifyComposition.js"], _modules["Stock/Navigator/Navigator.js"], _modules["Stock/RangeSelector/RangeSelector.js"], _modules["Stock/Scrollbar/Scrollbar.js"], _modules["Core/Axis/OrdinalAxis.js"], _modules["Series/OHLC/OHLCSeries.js"], _modules["Series/Flags/FlagsSeries.js"], _modules["Core/Chart/StockChart.js"]], function(Highcharts3, DataModifyComposition, Navigator, RangeSelector, Scrollbar, OrdinalAxis, OHLCSeries, FlagsSeries, StockChart) {
        var G = Highcharts3;
        G.Navigator = Navigator;
        G.RangeSelector = RangeSelector;
        G.Scrollbar = Scrollbar;
        G.StockChart = G.stockChart = StockChart.stockChart;
        DataModifyComposition.compose(G.Series, G.Axis, G.Point);
        FlagsSeries.compose(G.Renderer);
        Navigator.compose(G.Axis, G.Chart, G.Series);
        OHLCSeries.compose(G.Series);
        OrdinalAxis.compose(G.Axis, G.Series, G.Chart);
        RangeSelector.compose(G.Axis, G.Chart);
        Scrollbar.compose(G.Axis);
      });
    });
  }
});
export default require_stock_src();
/*! Bundled license information:

highcharts/modules/stock.src.js:
  (**
   * @license Highstock JS v10.3.3 (2023-01-20)
   *
   * Highcharts Stock as a plugin for Highcharts
   *
   * (c) 2010-2021 Torstein Honsi
   *
   * License: www.highcharts.com/license
   *)
*/
//# sourceMappingURL=highcharts_modules_stock__src.js.map
