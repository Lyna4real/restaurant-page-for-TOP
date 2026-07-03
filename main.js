/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `/* ============================================\n   HoneyBear Café — design tokens\n   Cream:        #FBF3DE\n   Cocoa text:   #3E2317\n   Honey amber:  #E7A72D\n   Toffee brown: #8C5A2B\n   Berry accent: #7A3B3B\n   Highlight:    #FFFBF0\n   Display font: Fraunces   |  Body font: Karla\n   ============================================ */\n\n:root {\n  --cream: #FBF3DE;\n  --highlight: #FFFBF0;\n  --cocoa: #3E2317;\n  --amber: #E7A72D;\n  --amber-deep: #C98A19;\n  --toffee: #8C5A2B;\n  --berry: #7A3B3B;\n  --line: rgba(62, 35, 23, 0.14);\n\n  --font-display: \"Fraunces\", Georgia, serif;\n  --font-body: \"Karla\", \"Segoe UI\", sans-serif;\n}\n\n* {\n  box-sizing: border-box;\n}\n\nhtml {\n  scroll-behavior: smooth;\n}\n\nbody {\n  margin: 0;\n  min-height: 100vh;\n  background-color: var(--cream);\n  background-image:\n    radial-gradient(circle at 12% 18%, rgba(231, 167, 45, 0.10) 0, transparent 40%),\n    radial-gradient(circle at 88% 82%, rgba(122, 59, 59, 0.08) 0, transparent 42%),\n    repeating-linear-gradient(60deg, rgba(140, 90, 43, 0.05) 0px, rgba(140, 90, 43, 0.05) 1px, transparent 1px, transparent 26px),\n    repeating-linear-gradient(-60deg, rgba(140, 90, 43, 0.05) 0px, rgba(140, 90, 43, 0.05) 1px, transparent 1px, transparent 26px);\n  font-family: var(--font-body);\n  color: var(--cocoa);\n  -webkit-font-smoothing: antialiased;\n}\n\n/* ---------- Header / brand mark ---------- */\n\nheader {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  padding: 2.5rem 1.5rem 3.5rem;\n  position: relative;\n}\n\nheader::before {\n  content: \"🍯 HoneyBear\";\n  flex-basis: 100%;\n  text-align: center;\n  font-family: var(--font-display);\n  font-weight: 600;\n  font-size: clamp(1.8rem, 4vw, 2.6rem);\n  color: var(--toffee);\n  letter-spacing: 0.02em;\n  margin-bottom: 1.6rem;\n}\n\n/* ---------- Honeycomb nav buttons (signature element) ---------- */\n\nnav {\n  display: flex;\n  flex-direction: row;\n  margin: 0 -0.35rem;\n}\n\nnav button {\n  font-family: var(--font-display);\n  font-weight: 600;\n  font-size: 1rem;\n  color: var(--highlight);\n  background: linear-gradient(160deg, var(--amber) 0%, var(--amber-deep) 100%);\n  border: none;\n  cursor: pointer;\n  width: 128px;\n  height: 96px;\n  clip-path: polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%);\n  transition: transform 0.2s ease, filter 0.2s ease;\n  position: relative;\n}\n\nnav button:hover {\n  transform: translateY(-6px);\n  filter: brightness(1.06);\n}\n\nnav button:active {\n  transform: translateY(-2px);\n}\n\nnav button:focus-visible {\n  outline: 3px solid var(--berry);\n  outline-offset: 4px;\n}\n\nnav.menu button {\n  background: linear-gradient(160deg, var(--toffee) 0%, #6f451f 100%);\n}\n\nnav.about button {\n  background: linear-gradient(160deg, var(--berry) 0%, #5c2c2c 100%);\n}\n\n/* ---------- Content card ---------- */\n\n#content {\n  flex-basis: 100%;\n  max-width: 760px;\n  margin: 0 auto;\n  background: var(--highlight);\n  border-radius: 18px;\n  box-shadow: 0 24px 48px -24px rgba(62, 35, 23, 0.35);\n  border: 1px solid var(--line);\n  overflow: hidden;\n}\n\n#content > div {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  padding: 2.75rem 2.5rem 3rem;\n  animation: fade-in 0.35s ease;\n}\n\n@keyframes fade-in {\n  from { opacity: 0; transform: translateY(6px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n/* ---------- Typography inside each page ---------- */\n\n#content h1 {\n  font-family: var(--font-display);\n  font-weight: 700;\n  font-size: 1.4rem;\n  color: var(--toffee);\n  margin: 1.2rem 0 -0.2rem;\n  padding-bottom: 0.4rem;\n  border-bottom: 2px solid var(--amber);\n  display: inline-block;\n}\n\n#content h1:first-child {\n  margin-top: 0;\n}\n\n#content div {\n  font-family: var(--font-body);\n  font-size: 1.02rem;\n  line-height: 1.75;\n  color: var(--cocoa);\n  white-space: pre-line;\n}\n\n/* Home page's opening blurb (pt1) reads as a pull-quote */\n#content > div:nth-child(1) > div:first-child {\n  font-family: var(--font-display);\n  font-style: italic;\n  font-weight: 500;\n  font-size: 1.28rem;\n  line-height: 1.6;\n  color: var(--berry);\n  padding-left: 1.1rem;\n  border-left: 3px solid var(--amber);\n}\n\n/* About page: three headings arrive first, then their matching paragraphs —\n   pairing them visually with matched accent order keeps the sequence readable */\n#content > div:nth-child(3) h1:nth-of-type(1) { color: var(--amber-deep); }\n#content > div:nth-child(3) h1:nth-of-type(2) { color: var(--toffee); }\n#content > div:nth-child(3) h1:nth-of-type(3) { color: var(--berry); }\n\n#content > div:nth-child(3) div:nth-of-type(1) { border-left: 3px solid var(--amber-deep); padding-left: 1rem; }\n#content > div:nth-child(3) div:nth-of-type(2) { border-left: 3px solid var(--toffee); padding-left: 1rem; }\n#content > div:nth-child(3) div:nth-of-type(3) { border-left: 3px solid var(--berry); padding-left: 1rem; }\n\n/* ---------- Responsive ---------- */\n\n@media (max-width: 620px) {\n  header {\n    padding: 1.75rem 1rem 2.5rem;\n  }\n\n  nav button {\n    width: 96px;\n    height: 72px;\n    font-size: 0.85rem;\n    clip-path: none;\n    border-radius: 999px;\n  }\n\n  #content > div {\n    padding: 2rem 1.4rem 2.4rem;\n  }\n\n  #content > div:nth-child(1) > div:first-child {\n    font-size: 1.1rem;\n  }\n}\n\n/* ---------- Accessibility ---------- */\n\n@media (prefers-reduced-motion: reduce) {\n  html { scroll-behavior: auto; }\n  nav button, #content > div { transition: none; animation: none; }\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurant/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurant/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/index01.js"
/*!************************!*\
  !*** ./src/index01.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _index02_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./index02.js */ \"./src/index02.js\");\n//index01\n\n\n(0,_index02_js__WEBPACK_IMPORTED_MODULE_1__.homePage)();\n\n// home page\n_index02_js__WEBPACK_IMPORTED_MODULE_1__.homeBtn.addEventListener('click', ()=>(0,_index02_js__WEBPACK_IMPORTED_MODULE_1__.homePage)());\n\n// menu page\n_index02_js__WEBPACK_IMPORTED_MODULE_1__.menuBtn.addEventListener('click', ()=>(0,_index02_js__WEBPACK_IMPORTED_MODULE_1__.menuPage)());\n\n\n// about page\n_index02_js__WEBPACK_IMPORTED_MODULE_1__.aboutBtn.addEventListener('click', ()=>(0,_index02_js__WEBPACK_IMPORTED_MODULE_1__.aboutPage)());\n\n\n\n//# sourceURL=webpack://restaurant/./src/index01.js?\n}");

/***/ },

/***/ "./src/index02.js"
/*!************************!*\
  !*** ./src/index02.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   aboutBtn: () => (/* binding */ aboutBtn),\n/* harmony export */   aboutMold: () => (/* binding */ aboutMold),\n/* harmony export */   aboutPage: () => (/* binding */ aboutPage),\n/* harmony export */   ah1: () => (/* binding */ ah1),\n/* harmony export */   ah2: () => (/* binding */ ah2),\n/* harmony export */   ah3: () => (/* binding */ ah3),\n/* harmony export */   apt1: () => (/* binding */ apt1),\n/* harmony export */   apt2: () => (/* binding */ apt2),\n/* harmony export */   apt3: () => (/* binding */ apt3),\n/* harmony export */   content: () => (/* binding */ content),\n/* harmony export */   h1: () => (/* binding */ h1),\n/* harmony export */   h2: () => (/* binding */ h2),\n/* harmony export */   homeBtn: () => (/* binding */ homeBtn),\n/* harmony export */   homeMold: () => (/* binding */ homeMold),\n/* harmony export */   homePage: () => (/* binding */ homePage),\n/* harmony export */   menuBtn: () => (/* binding */ menuBtn),\n/* harmony export */   menuMold: () => (/* binding */ menuMold),\n/* harmony export */   menuPage: () => (/* binding */ menuPage),\n/* harmony export */   mh1: () => (/* binding */ mh1),\n/* harmony export */   mh2: () => (/* binding */ mh2),\n/* harmony export */   mh3: () => (/* binding */ mh3),\n/* harmony export */   mpt1: () => (/* binding */ mpt1),\n/* harmony export */   mpt2: () => (/* binding */ mpt2),\n/* harmony export */   mpt3: () => (/* binding */ mpt3),\n/* harmony export */   pt1: () => (/* binding */ pt1),\n/* harmony export */   pt2: () => (/* binding */ pt2),\n/* harmony export */   pt3: () => (/* binding */ pt3)\n/* harmony export */ });\n// index02\nlet content= document.getElementById('content');\nlet homeBtn= document.querySelector('.home-btn');\nlet homeMold=document.createElement('div');\nlet menuBtn= document.querySelector('.menu-btn');\nlet menuMold= document.createElement('div');\nlet aboutBtn= document.querySelector('.about-btn');\nlet aboutMold= document.createElement('div')\ncontent.append(homeMold, menuMold, aboutMold);\n\n\n// created parts of the home page\nlet pt1= document.createElement('div');\npt1.innerText=\"HoneyBear's honey biscuits should honestly be illegal. People have skipped dessert at other restaurants just to save room. Warning: once you go HoneyBear, everywhere else tastes like a participation trophy\"\n\nlet h1=document.createElement('h1');\nh1.innerText='Hours of work:'\nlet pt2= document.createElement('div');\npt2.innerText=`${h1.innerText}\\n Everday from 6a.m to 10p.m except on Sundays`\n\nlet h2=document.createElement('h1');\nh2.innerText='Location:';\nlet pt3= document.createElement('div');\npt3.innerText=`${h2.innerText} \\n 123 Imaginary Corner \\nLand of Imagination, WD 00001`;\n\nhomeMold.append(pt1, h1, pt2, h2, pt3);\n\n// created parts of the menu page\nlet mh1= document.createElement('h1');\nmh1.innerText='Beverages:';\nlet mpt1= document.createElement('div');\nmpt1.innerText=`${mh1.innerText} \\n Hot Honey Milk 5$ \\n Hot Chocolate 5$ \\n Berries Smoothie 8$ \\n Lemonade 3$`\n\nlet mh2= document.createElement('h1');\nmh2.innerText='Desserts:';\nlet mpt2= document.createElement('div');\nmpt2.innerText=`${mh2.innerText} \\n Stuffed Cookie 5$ \\n IceCream of your choice 5$ \\n Fresh Butter Croissant 10$`;\n\nlet mh3= document.createElement('h1');\nmh3.innerText='Main Dishes:';\nlet mpt3= document.createElement('div');\nmpt3.innerText=`${mh3.innerText} \\n Truffle Parmesan Risotto 16$ \\n Herb-Crusted Salmon with Lemon Butter 19$ \\n Slow-Braised Short Rib 22$ \\n Roasted Garlic Chicken with Wild Mushrooms 17$ \\n Grilled Halloumi & Roasted Vegetable Bowl 13$`; \n\nmenuMold.append(mh1, mpt1, mh2, mpt2, mh3, mpt3);\n\n// created parts of the about page:\nlet ah1 = document.createElement('h1');\nah1.innerText = 'About Us:';\nlet apt1 = document.createElement('div');\napt1.innerText = `${ah1.innerText} \\n We are a small family-owned café dedicated to serving fresh, quality food and drinks. \\n Founded in 2015, our mission is to create a warm and welcoming space for our community.`;\n\nlet ah2 = document.createElement('h1');\nah2.innerText = 'Our Team:';\nlet apt2 = document.createElement('div');\napt2.innerText = `${ah2.innerText} \\n Our chefs and baristas bring years of experience and a passion for great flavors. \\n Every dish is made with care, using locally sourced ingredients whenever possible.`;\n\nlet ah3 = document.createElement('h1');\nah3.innerText = 'Visit Us:';\nlet apt3 = document.createElement('div');\napt3.innerText = `${ah3.innerText} \\n Open daily from 8am to 8pm. \\n 123 Imaginary Corner, Land of Imagination, WD 00001 \\n Come say hello — we'd love to see you!`;\n\naboutMold.append(ah1, ah2, ah3, apt1, apt2, apt3)\n\nfunction homePage(){\n    homeMold.style.display='flex'\n    menuMold.style.display='none';\n    aboutMold.style.display='none';\n}\n\nfunction menuPage(){\n    homeMold.style.display='none';\n    menuMold.style.display='flex';\n    aboutMold.style.display='none';\n}\n\nfunction aboutPage(){\n    homeMold.style.display='none';\n    menuMold.style.display='none';\n    aboutMold.style.display='flex';\n}\n\n\n\n//# sourceURL=webpack://restaurant/./src/index02.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			const getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index01.js");
/******/ 	
/******/ })()
;