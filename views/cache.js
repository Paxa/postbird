exports["_loader"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002F_loader.jade":".app-loader\n  span= message\n  small Please wait\n  if cancel\n    a.cancel-btn Cancel"};
;
    var locals_for_with = (locals || {});
    
    (function (cancel, message) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002F_loader.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"app-loader\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002F_loader.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002F_loader.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = message) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002F_loader.jade";
pug_html = pug_html + "\u003Csmall\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002F_loader.jade";
pug_html = pug_html + "Please wait\u003C\u002Fsmall\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002F_loader.jade";
if (cancel) {
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002F_loader.jade";
pug_html = pug_html + "\u003Ca class=\"cancel-btn\"\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002F_loader.jade";
pug_html = pug_html + "Cancel\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\n\u003C\u002Fdiv\u003E";
    }.call(this, "cancel" in locals_for_with ?
        locals_for_with.cancel :
        typeof cancel !== 'undefined' ? cancel : undefined, "message" in locals_for_with ?
        locals_for_with.message :
        typeof message !== 'undefined' ? message : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["_loader"].content = ".app-loader\n  span= message\n  small Please wait\n  if cancel\n    a.cancel-btn Cancel";
exports["content_tab"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade":".content-filter(filtered=!!state.filtered)\n  form\n    label Search:\n    select(name=\"filter-field\")\n      each column in data.fields\n        if column.name != 'ctid'\n          option(value = column.name selected = state.filterField == column.name)= column.name\n    select(name=\"filter-matcher\")\n      each matcher, key in matchers\n        option(value = key, selected = state.filterMatcher === key)= matcher.label\n    input(type=\"search\" placeholder=\"Search\" name=\"filter-value\" value=state.filterValue)\n    span.cancel(title=\"Cancel Filter\")\n    button Filter\n\n.rescol-wrapper(full-width=true)\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          each column in data.fields\n            if column.name != 'ctid'\n              - var colInfo = (types && types[column.name]) || { data_type: 'unknown', real_format: 'text' };\n              - var type = column_type_label(colInfo)\n              - var typeLabel = shorterTypeName(colInfo.data_type);\n              - var dir = sorting.column == column.name ? sorting.direction : ''\n              th(class= 'format-' + type, title=typeLabel, sortable=column.name, sortable-dir=dir)= column.name\n      tbody\n        each row in data.rows\n          tr(data-ctid = row.ctid)\n            each column in data.fields\n              if column.name != 'ctid'\n                - var colInfo = (types && types[column.name]) || { data_type: 'unknown', real_format: 'text' };\n                td\n                  != formatCell(row[column.name], colInfo.real_format, colInfo.data_type)\n                  != relatedRowsIcon(relations[column.name], column.name, row[column.name])\n\n\n.summary-and-pages.native-footer-bar\n  ul\n    \u002F\u002Fli\n    \u002F\u002F  a Remove\n    \u002F\u002Fli\n    \u002F\u002F  a Duplicate\n    li.info\n\n    li.pages.prev\n      a(exec=\"prevPage\") Prev\n    li.pages.next\n      a(exec=\"nextPage\") Next\n    li.reload\n      a(exec=\"reloadData\") Reload\n    if tableType == 'BASE TABLE'\n      li\n        a(exec=\"addRow\") Add New Row\n"};
;
    var locals_for_with = (locals || {});
    
    (function (column_type_label, data, formatCell, matchers, relatedRowsIcon, relations, shorterTypeName, sorting, state, tableType, types) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n\u003Cdiv" + (" class=\"content-filter\""+pug.attr("filtered", !!state.filtered, true, false)) + "\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n  \u003Cform\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "Search:\u003C\u002Flabel\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Cselect name=\"filter-field\"\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
// iterate data.fields
;(function(){
  var $$obj = data.fields;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var column = $$obj[pug_index0];
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
if (column.name != 'ctid') {
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n      \u003Coption" + (pug.attr("value", column.name, true, false)+pug.attr("selected", state.filterField == column.name, true, false)) + "\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.name) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var column = $$obj[pug_index0];
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
if (column.name != 'ctid') {
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n      \u003Coption" + (pug.attr("value", column.name, true, false)+pug.attr("selected", state.filterField == column.name, true, false)) + "\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.name) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\n    \u003C\u002Fselect\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Cselect name=\"filter-matcher\"\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
// iterate matchers
;(function(){
  var $$obj = matchers;
  if ('number' == typeof $$obj.length) {
      for (var key = 0, $$l = $$obj.length; key < $$l; key++) {
        var matcher = $$obj[key];
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n      \u003Coption" + (pug.attr("value", key, true, false)+pug.attr("selected", state.filterMatcher === key, true, false)) + "\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = matcher.label) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
      }
  } else {
    var $$l = 0;
    for (var key in $$obj) {
      $$l++;
      var matcher = $$obj[key];
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n      \u003Coption" + (pug.attr("value", key, true, false)+pug.attr("selected", state.filterMatcher === key, true, false)) + "\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = matcher.label) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n    \u003C\u002Fselect\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Cinput" + (" type=\"search\" placeholder=\"Search\" name=\"filter-value\""+pug.attr("value", state.filterValue, true, false)) + "\u002F\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"cancel\" title=\"Cancel Filter\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Cbutton\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "Filter\u003C\u002Fbutton\u003E\n  \u003C\u002Fform\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper\" full-width=\"full-width\"\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
// iterate data.fields
;(function(){
  var $$obj = data.fields;
  if ('number' == typeof $$obj.length) {
      for (var pug_index2 = 0, $$l = $$obj.length; pug_index2 < $$l; pug_index2++) {
        var column = $$obj[pug_index2];
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
if (column.name != 'ctid') {
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var colInfo = (types && types[column.name]) || { data_type: 'unknown', real_format: 'text' };
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var type = column_type_label(colInfo)
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var typeLabel = shorterTypeName(colInfo.data_type);
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var dir = sorting.column == column.name ? sorting.direction : ''
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n          \u003Cth" + (pug.attr("class", pug.classes(['format-' + type], [true]), false, false)+pug.attr("title", typeLabel, true, false)+pug.attr("sortable", column.name, true, false)+pug.attr("sortable-dir", dir, true, false)) + "\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.name) ? "" : pug_interp)) + "\u003C\u002Fth\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index2 in $$obj) {
      $$l++;
      var column = $$obj[pug_index2];
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
if (column.name != 'ctid') {
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var colInfo = (types && types[column.name]) || { data_type: 'unknown', real_format: 'text' };
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var type = column_type_label(colInfo)
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var typeLabel = shorterTypeName(colInfo.data_type);
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var dir = sorting.column == column.name ? sorting.direction : ''
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n          \u003Cth" + (pug.attr("class", pug.classes(['format-' + type], [true]), false, false)+pug.attr("title", typeLabel, true, false)+pug.attr("sortable", column.name, true, false)+pug.attr("sortable-dir", dir, true, false)) + "\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.name) ? "" : pug_interp)) + "\u003C\u002Fth\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
// iterate data.rows
;(function(){
  var $$obj = data.rows;
  if ('number' == typeof $$obj.length) {
      for (var pug_index3 = 0, $$l = $$obj.length; pug_index3 < $$l; pug_index3++) {
        var row = $$obj[pug_index3];
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n        \u003Ctr" + (pug.attr("data-ctid", row.ctid, true, false)) + "\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
// iterate data.fields
;(function(){
  var $$obj = data.fields;
  if ('number' == typeof $$obj.length) {
      for (var pug_index4 = 0, $$l = $$obj.length; pug_index4 < $$l; pug_index4++) {
        var column = $$obj[pug_index4];
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
if (column.name != 'ctid') {
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var colInfo = (types && types[column.name]) || { data_type: 'unknown', real_format: 'text' };
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (null == (pug_interp = formatCell(row[column.name], colInfo.real_format, colInfo.data_type)) ? "" : pug_interp);
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (null == (pug_interp = relatedRowsIcon(relations[column.name], column.name, row[column.name])) ? "" : pug_interp) + "\n          \u003C\u002Ftd\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index4 in $$obj) {
      $$l++;
      var column = $$obj[pug_index4];
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
if (column.name != 'ctid') {
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var colInfo = (types && types[column.name]) || { data_type: 'unknown', real_format: 'text' };
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (null == (pug_interp = formatCell(row[column.name], colInfo.real_format, colInfo.data_type)) ? "" : pug_interp);
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (null == (pug_interp = relatedRowsIcon(relations[column.name], column.name, row[column.name])) ? "" : pug_interp) + "\n          \u003C\u002Ftd\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\n        \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index3 in $$obj) {
      $$l++;
      var row = $$obj[pug_index3];
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n        \u003Ctr" + (pug.attr("data-ctid", row.ctid, true, false)) + "\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
// iterate data.fields
;(function(){
  var $$obj = data.fields;
  if ('number' == typeof $$obj.length) {
      for (var pug_index5 = 0, $$l = $$obj.length; pug_index5 < $$l; pug_index5++) {
        var column = $$obj[pug_index5];
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
if (column.name != 'ctid') {
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var colInfo = (types && types[column.name]) || { data_type: 'unknown', real_format: 'text' };
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (null == (pug_interp = formatCell(row[column.name], colInfo.real_format, colInfo.data_type)) ? "" : pug_interp);
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (null == (pug_interp = relatedRowsIcon(relations[column.name], column.name, row[column.name])) ? "" : pug_interp) + "\n          \u003C\u002Ftd\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index5 in $$obj) {
      $$l++;
      var column = $$obj[pug_index5];
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
if (column.name != 'ctid') {
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
var colInfo = (types && types[column.name]) || { data_type: 'unknown', real_format: 'text' };
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (null == (pug_interp = formatCell(row[column.name], colInfo.real_format, colInfo.data_type)) ? "" : pug_interp);
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + (null == (pug_interp = relatedRowsIcon(relations[column.name], column.name, row[column.name])) ? "" : pug_interp) + "\n          \u003C\u002Ftd\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\n        \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"summary-and-pages native-footer-bar\"\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n  \u003Cul\u003E";
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003C!--li--\u003E";
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003C!--  a Remove--\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003C!--li--\u003E";
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003C!--  a Duplicate--\u003E";
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Cli class=\"info\"\u003E\u003C\u002Fli\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Cli class=\"pages prev\"\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\u003Ca exec=\"prevPage\"\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "Prev\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Cli class=\"pages next\"\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\u003Ca exec=\"nextPage\"\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "Next\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
;pug_debug_line = 51;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Cli class=\"reload\"\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\u003Ca exec=\"reloadData\"\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "Reload\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
if (tableType == 'BASE TABLE') {
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\n    \u003Cli\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "\u003Ca exec=\"addRow\"\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fcontent_tab.jade";
pug_html = pug_html + "Add New Row\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
}
pug_html = pug_html + "\n  \u003C\u002Ful\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "column_type_label" in locals_for_with ?
        locals_for_with.column_type_label :
        typeof column_type_label !== 'undefined' ? column_type_label : undefined, "data" in locals_for_with ?
        locals_for_with.data :
        typeof data !== 'undefined' ? data : undefined, "formatCell" in locals_for_with ?
        locals_for_with.formatCell :
        typeof formatCell !== 'undefined' ? formatCell : undefined, "matchers" in locals_for_with ?
        locals_for_with.matchers :
        typeof matchers !== 'undefined' ? matchers : undefined, "relatedRowsIcon" in locals_for_with ?
        locals_for_with.relatedRowsIcon :
        typeof relatedRowsIcon !== 'undefined' ? relatedRowsIcon : undefined, "relations" in locals_for_with ?
        locals_for_with.relations :
        typeof relations !== 'undefined' ? relations : undefined, "shorterTypeName" in locals_for_with ?
        locals_for_with.shorterTypeName :
        typeof shorterTypeName !== 'undefined' ? shorterTypeName : undefined, "sorting" in locals_for_with ?
        locals_for_with.sorting :
        typeof sorting !== 'undefined' ? sorting : undefined, "state" in locals_for_with ?
        locals_for_with.state :
        typeof state !== 'undefined' ? state : undefined, "tableType" in locals_for_with ?
        locals_for_with.tableType :
        typeof tableType !== 'undefined' ? tableType : undefined, "types" in locals_for_with ?
        locals_for_with.types :
        typeof types !== 'undefined' ? types : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["content_tab"].content = ".content-filter(filtered=!!state.filtered)\n  form\n    label Search:\n    select(name=\"filter-field\")\n      each column in data.fields\n        if column.name != 'ctid'\n          option(value = column.name selected = state.filterField == column.name)= column.name\n    select(name=\"filter-matcher\")\n      each matcher, key in matchers\n        option(value = key, selected = state.filterMatcher === key)= matcher.label\n    input(type=\"search\" placeholder=\"Search\" name=\"filter-value\" value=state.filterValue)\n    span.cancel(title=\"Cancel Filter\")\n    button Filter\n\n.rescol-wrapper(full-width=true)\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          each column in data.fields\n            if column.name != 'ctid'\n              - var colInfo = (types && types[column.name]) || { data_type: 'unknown', real_format: 'text' };\n              - var type = column_type_label(colInfo)\n              - var typeLabel = shorterTypeName(colInfo.data_type);\n              - var dir = sorting.column == column.name ? sorting.direction : ''\n              th(class= 'format-' + type, title=typeLabel, sortable=column.name, sortable-dir=dir)= column.name\n      tbody\n        each row in data.rows\n          tr(data-ctid = row.ctid)\n            each column in data.fields\n              if column.name != 'ctid'\n                - var colInfo = (types && types[column.name]) || { data_type: 'unknown', real_format: 'text' };\n                td\n                  != formatCell(row[column.name], colInfo.real_format, colInfo.data_type)\n                  != relatedRowsIcon(relations[column.name], column.name, row[column.name])\n\n\n.summary-and-pages.native-footer-bar\n  ul\n    //li\n    //  a Remove\n    //li\n    //  a Duplicate\n    li.info\n\n    li.pages.prev\n      a(exec=\"prevPage\") Prev\n    li.pages.next\n      a(exec=\"nextPage\") Next\n    li.reload\n      a(exec=\"reloadData\") Reload\n    if tableType == 'BASE TABLE'\n      li\n        a(exec=\"addRow\") Add New Row\n";
exports["db_rows_table"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade":".rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    if data.fields && data.fields.length\n      table\n        thead\n          tr\n            each column in data.fields\n              - var type = column_type_label(column)\n              th(class= 'format-' + type, title= type)= column.name\n        tbody\n          each row in data.rows\n            tr\n              each column, index in data.fields\n                td!= formatCellFromSelect(row[index], column)\n    else\n      table\n        tbody\n          tr\n            td= data.command\n            td OK\n"};
;
    var locals_for_with = (locals || {});
    
    (function (column_type_label, data, formatCellFromSelect) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
if (data.fields && data.fields.length) {
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
// iterate data.fields
;(function(){
  var $$obj = data.fields;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var column = $$obj[pug_index0];
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
var type = column_type_label(column)
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n          \u003Cth" + (pug.attr("class", pug.classes(['format-' + type], [true]), false, false)+pug.attr("title", type, true, false)) + "\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.name) ? "" : pug_interp)) + "\u003C\u002Fth\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var column = $$obj[pug_index0];
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
var type = column_type_label(column)
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n          \u003Cth" + (pug.attr("class", pug.classes(['format-' + type], [true]), false, false)+pug.attr("title", type, true, false)) + "\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.name) ? "" : pug_interp)) + "\u003C\u002Fth\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
// iterate data.rows
;(function(){
  var $$obj = data.rows;
  if ('number' == typeof $$obj.length) {
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var row = $$obj[pug_index1];
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
// iterate data.fields
;(function(){
  var $$obj = data.fields;
  if ('number' == typeof $$obj.length) {
      for (var index = 0, $$l = $$obj.length; index < $$l; index++) {
        var column = $$obj[index];
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + (null == (pug_interp = formatCellFromSelect(row[index], column)) ? "" : pug_interp) + "\u003C\u002Ftd\u003E";
      }
  } else {
    var $$l = 0;
    for (var index in $$obj) {
      $$l++;
      var column = $$obj[index];
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + (null == (pug_interp = formatCellFromSelect(row[index], column)) ? "" : pug_interp) + "\u003C\u002Ftd\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n        \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index1 in $$obj) {
      $$l++;
      var row = $$obj[pug_index1];
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
// iterate data.fields
;(function(){
  var $$obj = data.fields;
  if ('number' == typeof $$obj.length) {
      for (var index = 0, $$l = $$obj.length; index < $$l; index++) {
        var column = $$obj[index];
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + (null == (pug_interp = formatCellFromSelect(row[index], column)) ? "" : pug_interp) + "\u003C\u002Ftd\u003E";
      }
  } else {
    var $$l = 0;
    for (var index in $$obj) {
      $$l++;
      var column = $$obj[index];
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + (null == (pug_interp = formatCellFromSelect(row[index], column)) ? "" : pug_interp) + "\u003C\u002Ftd\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n        \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E";
}
else {
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = data.command) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdb_rows_table.jade";
pug_html = pug_html + "OK\u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E";
}
pug_html = pug_html + "\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "column_type_label" in locals_for_with ?
        locals_for_with.column_type_label :
        typeof column_type_label !== 'undefined' ? column_type_label : undefined, "data" in locals_for_with ?
        locals_for_with.data :
        typeof data !== 'undefined' ? data : undefined, "formatCellFromSelect" in locals_for_with ?
        locals_for_with.formatCellFromSelect :
        typeof formatCellFromSelect !== 'undefined' ? formatCellFromSelect : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["db_rows_table"].content = ".rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    if data.fields && data.fields.length\n      table\n        thead\n          tr\n            each column in data.fields\n              - var type = column_type_label(column)\n              th(class= 'format-' + type, title= type)= column.name\n        tbody\n          each row in data.rows\n            tr\n              each column, index in data.fields\n                td!= formatCellFromSelect(row[index], column)\n    else\n      table\n        tbody\n          tr\n            td= data.command\n            td OK\n";
exports["dialogs/ai_settings"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade":".ai-settings-dialog\n  .ai-dialog-body\n    .ai-providers-col\n      .ai-section-header\n        span.title Detected on This System (Zero Setup)\n        span.count.ready-count\n      .ai-providers-list.detected-list\n\n      .ai-section-header\n        span.title Cloud & Custom Endpoints\n      .ai-providers-list.custom-list\n\n      .ai-section-header\n        span.title.muted Not Detected on System\n        span.count.muted Install to enable\n      .ai-providers-list.inactive-list\n\n    .ai-detail-col\n      .ai-detail-pane\n        h4.detail-title Select a provider\n        p.detail-desc\n        .detail-extra\n        .detail-config\n          .form-group.model-group\n            label Model Selection\n            select.model-select\n          .form-group.base-url-group.is-hidden\n            label Base URL (OpenAI-Compatible)\n            input.base-url-input(type=\"text\" placeholder=\"https:\u002F\u002Fapi.openai.com\u002Fv1\")\n          .form-group.api-key-group.is-hidden\n            label API Key\n            input.api-key-input(type=\"password\" placeholder=\"sk-...\")\n        .detail-status-box\n          .status-row\n            span.status-label Auth Status\n            span.status-val.auth-val ✓ Signed in via CLI\n          .status-row\n            span.status-label Privacy\n            span.status-val Schema & Errors Only\n        .detail-quota-box\n          .quota-header\n            span.quota-title Usage & Quotas\n            button.native-look.ai-quota-refresh-btn(type=\"button\" title=\"Refresh quota & usage\") ↻ Refresh\n          .quota-rows\n            .status-row\n              span.status-label 5h Window\n              span.status-val.quota-5h-val —\n            .status-row\n              span.status-label Weekly (7d)\n              span.status-val.quota-7d-val —\n            .status-row.quota-api-row\n              span.status-label Provider Quota\n              span.status-val.quota-api-val —\n        .detail-test-box\n          button.native-look.ai-test-btn(type=\"button\") ⚡ Test Connection\n          .ai-test-result.is-hidden\n      .ai-actions-bar\n        button.ai-confirm-btn Confirm & Use This AI\n        button.cancel Close\n"};
var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"ai-settings-dialog\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"ai-dialog-body\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"ai-providers-col\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-section-header\"\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"title\"\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Detected on This System (Zero Setup)\u003C\u002Fspan\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"count ready-count\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-providers-list detected-list\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-section-header\"\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"title\"\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Cloud & Custom Endpoints\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-providers-list custom-list\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-section-header\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"title muted\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Not Detected on System\u003C\u002Fspan\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"count muted\"\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Install to enable\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-providers-list inactive-list\"\u003E\u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"ai-detail-col\"\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-detail-pane\"\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n        \u003Ch4 class=\"detail-title\"\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Select a provider\u003C\u002Fh4\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n        \u003Cp class=\"detail-desc\"\u003E\u003C\u002Fp\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"detail-extra\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"detail-config\"\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"form-group model-group\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n            \u003Clabel\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Model Selection\u003C\u002Flabel\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n            \u003Cselect class=\"model-select\"\u003E\u003C\u002Fselect\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"form-group base-url-group is-hidden\"\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n            \u003Clabel\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Base URL (OpenAI-Compatible)\u003C\u002Flabel\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n            \u003Cinput class=\"base-url-input\" type=\"text\" placeholder=\"https:\u002F\u002Fapi.openai.com\u002Fv1\"\u002F\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"form-group api-key-group is-hidden\"\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n            \u003Clabel\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "API Key\u003C\u002Flabel\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n            \u003Cinput class=\"api-key-input\" type=\"password\" placeholder=\"sk-...\"\u002F\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"detail-status-box\"\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"status-row\"\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"status-label\"\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Auth Status\u003C\u002Fspan\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"status-val auth-val\"\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "✓ Signed in via CLI\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 37;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"status-row\"\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"status-label\"\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Privacy\u003C\u002Fspan\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"status-val\"\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Schema & Errors Only\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"detail-quota-box\"\u003E";
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"quota-header\"\u003E";
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"quota-title\"\u003E";
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Usage & Quotas\u003C\u002Fspan\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"native-look ai-quota-refresh-btn\" type=\"button\" title=\"Refresh quota &amp; usage\"\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "↻ Refresh\u003C\u002Fbutton\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"quota-rows\"\u003E";
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"status-row\"\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"status-label\"\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "5h Window\u003C\u002Fspan\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"status-val quota-5h-val\"\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "—\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"status-row\"\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"status-label\"\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Weekly (7d)\u003C\u002Fspan\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"status-val quota-7d-val\"\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "—\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 51;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"status-row quota-api-row\"\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"status-label\"\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Provider Quota\u003C\u002Fspan\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\u003Cspan class=\"status-val quota-api-val\"\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "—\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"detail-test-box\"\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"native-look ai-test-btn\" type=\"button\"\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "⚡ Test Connection\u003C\u002Fbutton\u003E";
;pug_debug_line = 56;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"ai-test-result is-hidden\"\u003E\u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-actions-bar\"\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"ai-confirm-btn\"\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Confirm & Use This AI\u003C\u002Fbutton\u003E";
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fai_settings.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/ai_settings"].content = ".ai-settings-dialog\n  .ai-dialog-body\n    .ai-providers-col\n      .ai-section-header\n        span.title Detected on This System (Zero Setup)\n        span.count.ready-count\n      .ai-providers-list.detected-list\n\n      .ai-section-header\n        span.title Cloud & Custom Endpoints\n      .ai-providers-list.custom-list\n\n      .ai-section-header\n        span.title.muted Not Detected on System\n        span.count.muted Install to enable\n      .ai-providers-list.inactive-list\n\n    .ai-detail-col\n      .ai-detail-pane\n        h4.detail-title Select a provider\n        p.detail-desc\n        .detail-extra\n        .detail-config\n          .form-group.model-group\n            label Model Selection\n            select.model-select\n          .form-group.base-url-group.is-hidden\n            label Base URL (OpenAI-Compatible)\n            input.base-url-input(type=\"text\" placeholder=\"https://api.openai.com/v1\")\n          .form-group.api-key-group.is-hidden\n            label API Key\n            input.api-key-input(type=\"password\" placeholder=\"sk-...\")\n        .detail-status-box\n          .status-row\n            span.status-label Auth Status\n            span.status-val.auth-val ✓ Signed in via CLI\n          .status-row\n            span.status-label Privacy\n            span.status-val Schema & Errors Only\n        .detail-quota-box\n          .quota-header\n            span.quota-title Usage & Quotas\n            button.native-look.ai-quota-refresh-btn(type=\"button\" title=\"Refresh quota & usage\") ↻ Refresh\n          .quota-rows\n            .status-row\n              span.status-label 5h Window\n              span.status-val.quota-5h-val —\n            .status-row\n              span.status-label Weekly (7d)\n              span.status-val.quota-7d-val —\n            .status-row.quota-api-row\n              span.status-label Provider Quota\n              span.status-val.quota-api-val —\n        .detail-test-box\n          button.native-look.ai-test-btn(type=\"button\") ⚡ Test Connection\n          .ai-test-result.is-hidden\n      .ai-actions-bar\n        button.ai-confirm-btn Confirm & Use This AI\n        button.cancel Close\n";
exports["dialogs/column_form"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade":"- data = data || {}\n\nform\n  p\n    label Name\n    input(name=\"name\", value = data.column_name type=\"text\")\n\n  p\n    label Type\n    select(name=\"type\")\n      option\n      each types, group in groupedTypes\n        optgroup(label = group)\n          each type in types\n            if type\n              - selected = data.udt_name && data.udt_name == type.udt_name\n              option(value = type.udt_name || type.name, title = type.description, selected = selected)= type.name\n  p\n    a(href=\"https:\u002F\u002Fwww.postgresql.org\u002Fdocs\u002Fcurrent\u002Fdatatype.html\", class=\"external docs-link\") Postgres Data Types\n\n  p\n    label Default value\n    input(name=\"default_value\", value = data.column_default type=\"text\")\n\n  p\n    label Max length\n    input(name=\"max_length\", value = data.character_maximum_length type=\"text\")\n\n  p\n    label\n      input(type=\"hidden\", name=\"allow_null\" value=\"0\")\n      input(type=\"checkbox\" name=\"allow_null\" value=\"1\", checked = (data.is_nullable == 'YES'))\n      = \"Allow null\"\n\n  input.pseudo-hidden(type=\"submit\")\n  p.buttons\n    if action == \"edit\"\n        button.ok Update Column\n    else\n        button.ok Add Column\n    button.cancel Cancel\n"};
;
    var locals_for_with = (locals || {});
    
    (function (action, data, groupedTypes, selected) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
data = data || {}
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n\u003Cform\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "Name\u003C\u002Flabel\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Cinput" + (" name=\"name\""+pug.attr("value", data.column_name, true, false)+" type=\"text\"") + "\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "Type\u003C\u002Flabel\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Cselect name=\"type\"\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n      \u003Coption\u003E\u003C\u002Foption\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
// iterate groupedTypes
;(function(){
  var $$obj = groupedTypes;
  if ('number' == typeof $$obj.length) {
      for (var group = 0, $$l = $$obj.length; group < $$l; group++) {
        var types = $$obj[group];
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n      \u003Coptgroup" + (pug.attr("label", group, true, false)) + "\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
// iterate types
;(function(){
  var $$obj = types;
  if ('number' == typeof $$obj.length) {
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var type = $$obj[pug_index1];
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
if (type) {
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
selected = data.udt_name && data.udt_name == type.udt_name
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n        \u003Coption" + (pug.attr("value", type.udt_name || type.name, true, false)+pug.attr("title", type.description, true, false)+pug.attr("selected", selected, true, false)) + "\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = type.name) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index1 in $$obj) {
      $$l++;
      var type = $$obj[pug_index1];
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
if (type) {
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
selected = data.udt_name && data.udt_name == type.udt_name
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n        \u003Coption" + (pug.attr("value", type.udt_name || type.name, true, false)+pug.attr("title", type.description, true, false)+pug.attr("selected", selected, true, false)) + "\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = type.name) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Foptgroup\u003E";
      }
  } else {
    var $$l = 0;
    for (var group in $$obj) {
      $$l++;
      var types = $$obj[group];
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n      \u003Coptgroup" + (pug.attr("label", group, true, false)) + "\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
// iterate types
;(function(){
  var $$obj = types;
  if ('number' == typeof $$obj.length) {
      for (var pug_index2 = 0, $$l = $$obj.length; pug_index2 < $$l; pug_index2++) {
        var type = $$obj[pug_index2];
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
if (type) {
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
selected = data.udt_name && data.udt_name == type.udt_name
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n        \u003Coption" + (pug.attr("value", type.udt_name || type.name, true, false)+pug.attr("title", type.description, true, false)+pug.attr("selected", selected, true, false)) + "\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = type.name) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index2 in $$obj) {
      $$l++;
      var type = $$obj[pug_index2];
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
if (type) {
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
selected = data.udt_name && data.udt_name == type.udt_name
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n        \u003Coption" + (pug.attr("value", type.udt_name || type.name, true, false)+pug.attr("title", type.description, true, false)+pug.attr("selected", selected, true, false)) + "\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = type.name) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Foptgroup\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n    \u003C\u002Fselect\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\u003Ca class=\"external docs-link\" href=\"https:\u002F\u002Fwww.postgresql.org\u002Fdocs\u002Fcurrent\u002Fdatatype.html\"\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "Postgres Data Types\u003C\u002Fa\u003E\u003C\u002Fp\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "Default value\u003C\u002Flabel\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Cinput" + (" name=\"default_value\""+pug.attr("value", data.column_default, true, false)+" type=\"text\"") + "\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "Max length\u003C\u002Flabel\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Cinput" + (" name=\"max_length\""+pug.attr("value", data.character_maximum_length, true, false)+" type=\"text\"") + "\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n      \u003Cinput type=\"hidden\" name=\"allow_null\" value=\"0\"\u002F\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n      \u003Cinput" + (" type=\"checkbox\" name=\"allow_null\" value=\"1\""+pug.attr("checked", (data.is_nullable == 'YES'), true, false)) + "\u002F\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Allow null") ? "" : pug_interp)) + "\n    \u003C\u002Flabel\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n  \u003Cinput class=\"pseudo-hidden\" type=\"submit\"\u002F\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 37;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
if (action == "edit") {
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "Update Column\u003C\u002Fbutton\u003E";
}
else {
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "Add Column\u003C\u002Fbutton\u003E";
}
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fcolumn_form.jade";
pug_html = pug_html + "Cancel\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E\n\u003C\u002Fform\u003E";
    }.call(this, "action" in locals_for_with ?
        locals_for_with.action :
        typeof action !== 'undefined' ? action : undefined, "data" in locals_for_with ?
        locals_for_with.data :
        typeof data !== 'undefined' ? data : undefined, "groupedTypes" in locals_for_with ?
        locals_for_with.groupedTypes :
        typeof groupedTypes !== 'undefined' ? groupedTypes : undefined, "selected" in locals_for_with ?
        locals_for_with.selected :
        typeof selected !== 'undefined' ? selected : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/column_form"].content = "- data = data || {}\n\nform\n  p\n    label Name\n    input(name=\"name\", value = data.column_name type=\"text\")\n\n  p\n    label Type\n    select(name=\"type\")\n      option\n      each types, group in groupedTypes\n        optgroup(label = group)\n          each type in types\n            if type\n              - selected = data.udt_name && data.udt_name == type.udt_name\n              option(value = type.udt_name || type.name, title = type.description, selected = selected)= type.name\n  p\n    a(href=\"https://www.postgresql.org/docs/current/datatype.html\", class=\"external docs-link\") Postgres Data Types\n\n  p\n    label Default value\n    input(name=\"default_value\", value = data.column_default type=\"text\")\n\n  p\n    label Max length\n    input(name=\"max_length\", value = data.character_maximum_length type=\"text\")\n\n  p\n    label\n      input(type=\"hidden\", name=\"allow_null\" value=\"0\")\n      input(type=\"checkbox\" name=\"allow_null\" value=\"1\", checked = (data.is_nullable == 'YES'))\n      = \"Allow null\"\n\n  input.pseudo-hidden(type=\"submit\")\n  p.buttons\n    if action == \"edit\"\n        button.ok Update Column\n    else\n        button.ok Add Column\n    button.cancel Cancel\n";
exports["dialogs/connection_list"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade":".rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th PID\n          th Database\n          th User\n          th IP\n          th Application\n          th State\n          th Query\n      tbody\n        each client in connections\n          tr\n            td= client.pid\n            td\n              if client.datname\n                = client.datname\n              else\n                i.null NULL\n            td= client.usename\n            td= client.client_addr\n            td= client.state_change ? client.application_name : client.backend_type\n            td= client.state\n            td\n              if client.state == 'active'\n                code.result.pgsql= client.query\n\np.buttons\n  button.cancel Close\n"};
;
    var locals_for_with = (locals || {});
    
    (function (connections) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "PID\u003C\u002Fth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "Database\u003C\u002Fth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "User\u003C\u002Fth\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "IP\u003C\u002Fth\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "Application\u003C\u002Fth\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "State\u003C\u002Fth\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "Query\u003C\u002Fth\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
// iterate connections
;(function(){
  var $$obj = connections;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var client = $$obj[pug_index0];
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.pid) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
if (client.datname) {
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.datname) ? "" : pug_interp));
}
else {
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\u003Ci class=\"null\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "NULL\u003C\u002Fi\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.usename) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.client_addr) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.state_change ? client.application_name : client.backend_type) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.state) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
if (client.state == 'active') {
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\u003Ccode class=\"result pgsql\"\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.query) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var client = $$obj[pug_index0];
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.pid) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
if (client.datname) {
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.datname) ? "" : pug_interp));
}
else {
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\u003Ci class=\"null\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "NULL\u003C\u002Fi\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.usename) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.client_addr) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.state_change ? client.application_name : client.backend_type) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.state) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
if (client.state == 'active') {
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\u003Ccode class=\"result pgsql\"\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = client.query) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n\u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fconnection_list.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n\u003C\u002Fp\u003E";
    }.call(this, "connections" in locals_for_with ?
        locals_for_with.connections :
        typeof connections !== 'undefined' ? connections : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/connection_list"].content = ".rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th PID\n          th Database\n          th User\n          th IP\n          th Application\n          th State\n          th Query\n      tbody\n        each client in connections\n          tr\n            td= client.pid\n            td\n              if client.datname\n                = client.datname\n              else\n                i.null NULL\n            td= client.usename\n            td= client.client_addr\n            td= client.state_change ? client.application_name : client.backend_type\n            td= client.state\n            td\n              if client.state == 'active'\n                code.result.pgsql= client.query\n\np.buttons\n  button.cancel Close\n";
exports["dialogs/def_procedure"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fdef_procedure.jade":"code.general.pgsql= source\n\np.buttons.close-btn\n  button.cancel Close"};
;
    var locals_for_with = (locals || {});
    
    (function (source) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fdef_procedure.jade";
pug_html = pug_html + "\u003Ccode class=\"general pgsql\"\u003E";
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fdef_procedure.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = source) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fdef_procedure.jade";
pug_html = pug_html + "\n\u003Cp class=\"buttons close-btn\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fdef_procedure.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fdef_procedure.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n\u003C\u002Fp\u003E";
    }.call(this, "source" in locals_for_with ?
        locals_for_with.source :
        typeof source !== 'undefined' ? source : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/def_procedure"].content = "code.general.pgsql= source\n\np.buttons.close-btn\n  button.cancel Close";
exports["dialogs/edit_procedure"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_procedure.jade":"textarea.editor= proc.full_prosrc\n\np.buttons.close-btn\n  button.ok Save\n  button.cancel Close\n"};
;
    var locals_for_with = (locals || {});
    
    (function (proc) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_procedure.jade";
pug_html = pug_html + "\n\u003Ctextarea class=\"editor\"\u003E";
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_procedure.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.full_prosrc) ? "" : pug_interp)) + "\u003C\u002Ftextarea\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_procedure.jade";
pug_html = pug_html + "\n\u003Cp class=\"buttons close-btn\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_procedure.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_procedure.jade";
pug_html = pug_html + "Save\u003C\u002Fbutton\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_procedure.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_procedure.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n\u003C\u002Fp\u003E";
    }.call(this, "proc" in locals_for_with ?
        locals_for_with.proc :
        typeof proc !== 'undefined' ? proc : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/edit_procedure"].content = "textarea.editor= proc.full_prosrc\n\np.buttons.close-btn\n  button.ok Save\n  button.cancel Close\n";
exports["dialogs/edit_value"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade":"form\n  - valueIsNull = fieldType.is_nullable && value === null\n\n  p\n    - numericTypes = ['bigint', 'integer', 'real', 'smallint', 'double precision', 'numeric', 'decimal']\n    if fieldType.data_type == \"integer\" || numericTypes.includes(fieldType.udt_name) || numericTypes.includes(fieldType.data_type)\n      input.number-value(name=\"value\" type=\"number\" value=value disabled=valueIsNull)\n    else if fieldType.udt_name == \"timestamp\" || fieldType.udt_name == \"timestamptz\" || fieldType.udt_name == \"date\" || fieldType.udt_name == \"timetz\"\n      input.date-value(name=\"value\" type=\"text\" value=editDateFormat(value, fieldType.udt_name) disabled=valueIsNull)\n    else if fieldType.udt_name == \"bool\"\n      select(name=\"value\" disabled=valueIsNull)\n        option(value=\"true\"  selected=value) true\n        option(value=\"false\" selected=(value === false) ) false\n    else\n      if [\"json\", \"jsonb\"].includes(fieldType.udt_name) || (fieldType.data_type.includes(\"[]\") && Array.isArray(value))\n        - value = JSON.stringify(value, null, 2)\n      textarea(name=\"value\" placeholder=fieldType.column_default disabled=valueIsNull)= value\n\n  if fieldType.is_nullable\n    label\n      = \"Null\"\n      input.value-is-null(type=\"checkbox\" name=\"value_is_null\" value=\"true\" checked=valueIsNull )\n\n  p.buttons\n    button.ok Update\n    button.cancel Cancel\n"};
;
    var locals_for_with = (locals || {});
    
    (function (Array, JSON, editDateFormat, fieldType, numericTypes, value, valueIsNull) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n\u003Cform\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
valueIsNull = fieldType.is_nullable && value === null
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
numericTypes = ['bigint', 'integer', 'real', 'smallint', 'double precision', 'numeric', 'decimal']
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
if (fieldType.data_type == "integer" || numericTypes.includes(fieldType.udt_name) || numericTypes.includes(fieldType.data_type)) {
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n    \u003Cinput" + (" class=\"number-value\""+" name=\"value\" type=\"number\""+pug.attr("value", value, true, false)+pug.attr("disabled", valueIsNull, true, false)) + "\u002F\u003E";
}
else
if (fieldType.udt_name == "timestamp" || fieldType.udt_name == "timestamptz" || fieldType.udt_name == "date" || fieldType.udt_name == "timetz") {
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n    \u003Cinput" + (" class=\"date-value\""+" name=\"value\" type=\"text\""+pug.attr("value", editDateFormat(value, fieldType.udt_name), true, false)+pug.attr("disabled", valueIsNull, true, false)) + "\u002F\u003E";
}
else
if (fieldType.udt_name == "bool") {
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n    \u003Cselect" + (" name=\"value\""+pug.attr("disabled", valueIsNull, true, false)) + "\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n      \u003Coption" + (" value=\"true\""+pug.attr("selected", value, true, false)) + "\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "true\u003C\u002Foption\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n      \u003Coption" + (" value=\"false\""+pug.attr("selected", (value === false), true, false)) + "\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "false\u003C\u002Foption\u003E\n    \u003C\u002Fselect\u003E";
}
else {
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
if (["json", "jsonb"].includes(fieldType.udt_name) || (fieldType.data_type.includes("[]") && Array.isArray(value))) {
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
value = JSON.stringify(value, null, 2)
}
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n    \u003Ctextarea" + (" name=\"value\""+pug.attr("placeholder", fieldType.column_default, true, false)+pug.attr("disabled", valueIsNull, true, false)) + "\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = value) ? "" : pug_interp)) + "\u003C\u002Ftextarea\u003E";
}
pug_html = pug_html + "\n  \u003C\u002Fp\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
if (fieldType.is_nullable) {
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n  \u003Clabel\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Null") ? "" : pug_interp));
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n    \u003Cinput" + (" class=\"value-is-null\""+" type=\"checkbox\" name=\"value_is_null\" value=\"true\""+pug.attr("checked", valueIsNull, true, false)) + "\u002F\u003E\n  \u003C\u002Flabel\u003E";
}
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "Update\u003C\u002Fbutton\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fedit_value.jade";
pug_html = pug_html + "Cancel\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E\n\u003C\u002Fform\u003E";
    }.call(this, "Array" in locals_for_with ?
        locals_for_with.Array :
        typeof Array !== 'undefined' ? Array : undefined, "JSON" in locals_for_with ?
        locals_for_with.JSON :
        typeof JSON !== 'undefined' ? JSON : undefined, "editDateFormat" in locals_for_with ?
        locals_for_with.editDateFormat :
        typeof editDateFormat !== 'undefined' ? editDateFormat : undefined, "fieldType" in locals_for_with ?
        locals_for_with.fieldType :
        typeof fieldType !== 'undefined' ? fieldType : undefined, "numericTypes" in locals_for_with ?
        locals_for_with.numericTypes :
        typeof numericTypes !== 'undefined' ? numericTypes : undefined, "value" in locals_for_with ?
        locals_for_with.value :
        typeof value !== 'undefined' ? value : undefined, "valueIsNull" in locals_for_with ?
        locals_for_with.valueIsNull :
        typeof valueIsNull !== 'undefined' ? valueIsNull : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/edit_value"].content = "form\n  - valueIsNull = fieldType.is_nullable && value === null\n\n  p\n    - numericTypes = ['bigint', 'integer', 'real', 'smallint', 'double precision', 'numeric', 'decimal']\n    if fieldType.data_type == \"integer\" || numericTypes.includes(fieldType.udt_name) || numericTypes.includes(fieldType.data_type)\n      input.number-value(name=\"value\" type=\"number\" value=value disabled=valueIsNull)\n    else if fieldType.udt_name == \"timestamp\" || fieldType.udt_name == \"timestamptz\" || fieldType.udt_name == \"date\" || fieldType.udt_name == \"timetz\"\n      input.date-value(name=\"value\" type=\"text\" value=editDateFormat(value, fieldType.udt_name) disabled=valueIsNull)\n    else if fieldType.udt_name == \"bool\"\n      select(name=\"value\" disabled=valueIsNull)\n        option(value=\"true\"  selected=value) true\n        option(value=\"false\" selected=(value === false) ) false\n    else\n      if [\"json\", \"jsonb\"].includes(fieldType.udt_name) || (fieldType.data_type.includes(\"[]\") && Array.isArray(value))\n        - value = JSON.stringify(value, null, 2)\n      textarea(name=\"value\" placeholder=fieldType.column_default disabled=valueIsNull)= value\n\n  if fieldType.is_nullable\n    label\n      = \"Null\"\n      input.value-is-null(type=\"checkbox\" name=\"value_is_null\" value=\"true\" checked=valueIsNull )\n\n  p.buttons\n    button.ok Update\n    button.cancel Cancel\n";
exports["dialogs/error_report"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade":".error-report-container\n  p(style=\"margin: 0 0 8px 0; text-align: left; font-size: 12px; color: #555;\")\n    | Postbird encountered an unexpected error. Nothing is sent automatically. You can review the sanitized details below and report it on GitHub or via email.\n  code.result= reportText\n\np.buttons\n  button.btn-report-github(type=\"button\") Report on GitHub\n  button.btn-report-email(type=\"button\") Send via Email\n  button.btn-copy-error(type=\"button\") Copy Details\n  button.cancel(type=\"button\") Close\n"};
;
    var locals_for_with = (locals || {});
    
    (function (reportText) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"error-report-container\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "\n  \u003Cp style=\"margin: 0 0 8px 0; text-align: left; font-size: 12px; color: #555;\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "Postbird encountered an unexpected error. Nothing is sent automatically. You can review the sanitized details below and report it on GitHub or via email.\u003C\u002Fp\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "\u003Ccode class=\"result\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = reportText) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "\n\u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"btn-report-github\" type=\"button\"\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "Report on GitHub\u003C\u002Fbutton\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"btn-report-email\" type=\"button\"\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "Send via Email\u003C\u002Fbutton\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"btn-copy-error\" type=\"button\"\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "Copy Details\u003C\u002Fbutton\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"cancel\" type=\"button\"\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Ferror_report.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n\u003C\u002Fp\u003E";
    }.call(this, "reportText" in locals_for_with ?
        locals_for_with.reportText :
        typeof reportText !== 'undefined' ? reportText : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/error_report"].content = ".error-report-container\n  p(style=\"margin: 0 0 8px 0; text-align: left; font-size: 12px; color: #555;\")\n    | Postbird encountered an unexpected error. Nothing is sent automatically. You can review the sanitized details below and report it on GitHub or via email.\n  code.result= reportText\n\np.buttons\n  button.btn-report-github(type=\"button\") Report on GitHub\n  button.btn-report-email(type=\"button\") Send via Email\n  button.btn-copy-error(type=\"button\") Copy Details\n  button.cancel(type=\"button\") Close\n";
exports["dialogs/export_file"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade":"header\n  = \"Exporting database '\"\n  b= database\n  = \"'\"\n\nform\n  p.save-to-file\n    = \"Save to file:\"\n    input(type=\"text\" name=\"export_to_file\" readonly placeholder=\"click to select file...\")\n  p\n    label\n      = \"Export structure\"\n      input(type=\"checkbox\" name=\"export_structure\" checked)\n  p\n    label\n      = \"Export data\"\n      input(type=\"checkbox\" name=\"export_data\" checked)\n\n  p\n    label\n      = \"Objects ownership\"\n      input(type=\"checkbox\" name=\"objects_ownership\")\n\n  code.result\n\n  p.buttons.default-buttons\n    button.ok Start\n    button.cancel Cancel\n  p.buttons.close-btn(style=\"display: none\")\n    button.cancel Close"};
;
    var locals_for_with = (locals || {});
    
    (function (database) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n\u003Cheader\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Exporting database '") ? "" : pug_interp));
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\u003Cb\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = database) ? "" : pug_interp)) + "\u003C\u002Fb\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "'") ? "" : pug_interp)) + "\n\u003C\u002Fheader\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n\u003Cform\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n  \u003Cp class=\"save-to-file\"\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Save to file:") ? "" : pug_interp));
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n    \u003Cinput type=\"text\" name=\"export_to_file\" readonly=\"readonly\" placeholder=\"click to select file...\"\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Export structure") ? "" : pug_interp));
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n      \u003Cinput type=\"checkbox\" name=\"export_structure\" checked=\"checked\"\u002F\u003E\n    \u003C\u002Flabel\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Export data") ? "" : pug_interp));
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n      \u003Cinput type=\"checkbox\" name=\"export_data\" checked=\"checked\"\u002F\u003E\n    \u003C\u002Flabel\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Objects ownership") ? "" : pug_interp));
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n      \u003Cinput type=\"checkbox\" name=\"objects_ownership\"\u002F\u003E\n    \u003C\u002Flabel\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\u003Ccode class=\"result\"\u003E\u003C\u002Fcode\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons default-buttons\"\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "Start\u003C\u002Fbutton\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "Cancel\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons close-btn\" style=\"display: none\"\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fexport_file.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E\n\u003C\u002Fform\u003E";
    }.call(this, "database" in locals_for_with ?
        locals_for_with.database :
        typeof database !== 'undefined' ? database : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/export_file"].content = "header\n  = \"Exporting database '\"\n  b= database\n  = \"'\"\n\nform\n  p.save-to-file\n    = \"Save to file:\"\n    input(type=\"text\" name=\"export_to_file\" readonly placeholder=\"click to select file...\")\n  p\n    label\n      = \"Export structure\"\n      input(type=\"checkbox\" name=\"export_structure\" checked)\n  p\n    label\n      = \"Export data\"\n      input(type=\"checkbox\" name=\"export_data\" checked)\n\n  p\n    label\n      = \"Objects ownership\"\n      input(type=\"checkbox\" name=\"objects_ownership\")\n\n  code.result\n\n  p.buttons.default-buttons\n    button.ok Start\n    button.cancel Cancel\n  p.buttons.close-btn(style=\"display: none\")\n    button.cancel Close";
exports["dialogs/import_file"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade":"header\n  = \"Importing File:\"\n  code\n    = filename\n\nform\n  p\n    label Database\n    select(name=\"database\")\n      each database in databases\n        option( value = database, selected = (database == currentDb) )= database\n\n      option(disabled = true) -----\n      option(value = '**create-db**') Create database\n\n  p.new-database-input.is-hidden\n    label New database\n    input(name=\"new_database_name\")\n\n  input.pseudo-hidden(type=\"submit\")\n\n  code.result\n\n  p.buttons.default-buttons\n    button.ok Import File\n    button.load-editor(type=\"button\") Open in Query Editor\n    button.cancel Cancel\n  p.buttons.close-btn(style=\"display: none\")\n    button.cancel Close"};
;
    var locals_for_with = (locals || {});
    
    (function (currentDb, databases, filename) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n\u003Cheader\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Importing File:") ? "" : pug_interp));
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\u003Ccode\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = filename) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\n\u003C\u002Fheader\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n\u003Cform\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "Database\u003C\u002Flabel\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n    \u003Cselect name=\"database\"\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
// iterate databases
;(function(){
  var $$obj = databases;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var database = $$obj[pug_index0];
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n      \u003Coption" + (pug.attr("value", database, true, false)+pug.attr("selected", (database == currentDb), true, false)) + "\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = database) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var database = $$obj[pug_index0];
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n      \u003Coption" + (pug.attr("value", database, true, false)+pug.attr("selected", (database == currentDb), true, false)) + "\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = database) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
    }
  }
}).call(this);

;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n      \u003Coption disabled=\"disabled\"\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "-----\u003C\u002Foption\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n      \u003Coption value=\"**create-db**\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "Create database\u003C\u002Foption\u003E\n    \u003C\u002Fselect\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n  \u003Cp class=\"new-database-input is-hidden\"\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "New database\u003C\u002Flabel\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n    \u003Cinput name=\"new_database_name\"\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n  \u003Cinput class=\"pseudo-hidden\" type=\"submit\"\u002F\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\u003Ccode class=\"result\"\u003E\u003C\u002Fcode\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons default-buttons\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "Import File\u003C\u002Fbutton\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"load-editor\" type=\"button\"\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "Open in Query Editor\u003C\u002Fbutton\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "Cancel\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons close-btn\" style=\"display: none\"\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fimport_file.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E\n\u003C\u002Fform\u003E";
    }.call(this, "currentDb" in locals_for_with ?
        locals_for_with.currentDb :
        typeof currentDb !== 'undefined' ? currentDb : undefined, "databases" in locals_for_with ?
        locals_for_with.databases :
        typeof databases !== 'undefined' ? databases : undefined, "filename" in locals_for_with ?
        locals_for_with.filename :
        typeof filename !== 'undefined' ? filename : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/import_file"].content = "header\n  = \"Importing File:\"\n  code\n    = filename\n\nform\n  p\n    label Database\n    select(name=\"database\")\n      each database in databases\n        option( value = database, selected = (database == currentDb) )= database\n\n      option(disabled = true) -----\n      option(value = '**create-db**') Create database\n\n  p.new-database-input.is-hidden\n    label New database\n    input(name=\"new_database_name\")\n\n  input.pseudo-hidden(type=\"submit\")\n\n  code.result\n\n  p.buttons.default-buttons\n    button.ok Import File\n    button.load-editor(type=\"button\") Open in Query Editor\n    button.cancel Cancel\n  p.buttons.close-btn(style=\"display: none\")\n    button.cancel Close";
exports["dialogs/index_form"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade":"\nform\n  p\n    label(for=\"index_name_field\") Name\n    input#index_name_field(name=\"name\", placeholder=\"optional\" type=\"text\")\n\n  p\n    label Columns\n    ul.columns-names\n      each column in columns\n        li\n          label\n            input(type=\"checkbox\", name=\"columns[\" + column.column_name + \"]\", value= column.column_name)\n            = column.column_name\n  p\n    label(for=\"index_uniq_field\") Uniq\n    input#index_uniq_field(type=\"checkbox\", name=\"uniq\", value=\"1\")\n\n  p\n    label(for=\"index_method_field\") Index Type\n    select#index_method_field(name=\"method\")\n      option(value=\"btree\") btree\n      option(value=\"hash\") hash\n      option(value=\"gist\") gist\n      option(value=\"spgist\") spgist\n      option(value=\"gin\") gin\n      option(value=\"brin\") brin\n    br\n    a(href=\"https:\u002F\u002Fwww.citusdata.com\u002Fblog\u002F2017\u002F10\u002F17\u002Ftour-of-postgres-index-types\u002F\" class=\"external docs-link\") About Index Types\n\n  input.pseudo-hidden(type=\"submit\")\n  p.buttons\n    button.ok Add Index\n    button.cancel Cancel\n"};
;
    var locals_for_with = (locals || {});
    
    (function (columns) {
      var pug_indent = [];
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n\u003Cform\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n    \u003Clabel for=\"index_name_field\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "Name\u003C\u002Flabel\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n    \u003Cinput id=\"index_name_field\" name=\"name\" placeholder=\"optional\" type=\"text\"\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "Columns\u003C\u002Flabel\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n    \u003Cul class=\"columns-names\"\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
// iterate columns
;(function(){
  var $$obj = columns;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var column = $$obj[pug_index0];
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n      \u003Cli\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n        \u003Clabel\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n          \u003Cinput" + (" type=\"checkbox\""+pug.attr("name", "columns[" + column.column_name + "]", true, false)+pug.attr("value", column.column_name, true, false)) + "\u002F\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.column_name) ? "" : pug_interp)) + "\n        \u003C\u002Flabel\u003E\n      \u003C\u002Fli\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var column = $$obj[pug_index0];
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n      \u003Cli\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n        \u003Clabel\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n          \u003Cinput" + (" type=\"checkbox\""+pug.attr("name", "columns[" + column.column_name + "]", true, false)+pug.attr("value", column.column_name, true, false)) + "\u002F\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.column_name) ? "" : pug_interp)) + "\n        \u003C\u002Flabel\u003E\n      \u003C\u002Fli\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n    \u003C\u002Ful\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n    \u003Clabel for=\"index_uniq_field\"\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "Uniq\u003C\u002Flabel\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n    \u003Cinput id=\"index_uniq_field\" type=\"checkbox\" name=\"uniq\" value=\"1\"\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n    \u003Clabel for=\"index_method_field\"\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "Index Type\u003C\u002Flabel\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n    \u003Cselect id=\"index_method_field\" name=\"method\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n      \u003Coption value=\"btree\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "btree\u003C\u002Foption\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n      \u003Coption value=\"hash\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "hash\u003C\u002Foption\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n      \u003Coption value=\"gist\"\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "gist\u003C\u002Foption\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n      \u003Coption value=\"spgist\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "spgist\u003C\u002Foption\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n      \u003Coption value=\"gin\"\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "gin\u003C\u002Foption\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n      \u003Coption value=\"brin\"\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "brin\u003C\u002Foption\u003E\n    \u003C\u002Fselect\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\u003Ca class=\"external docs-link\" href=\"https:\u002F\u002Fwww.citusdata.com\u002Fblog\u002F2017\u002F10\u002F17\u002Ftour-of-postgres-index-types\u002F\"\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "About Index Types\u003C\u002Fa\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n  \u003Cinput class=\"pseudo-hidden\" type=\"submit\"\u002F\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "Add Index\u003C\u002Fbutton\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Findex_form.jade";
pug_html = pug_html + "Cancel\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E\n\u003C\u002Fform\u003E";
    }.call(this, "columns" in locals_for_with ?
        locals_for_with.columns :
        typeof columns !== 'undefined' ? columns : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/index_form"].content = "\nform\n  p\n    label(for=\"index_name_field\") Name\n    input#index_name_field(name=\"name\", placeholder=\"optional\" type=\"text\")\n\n  p\n    label Columns\n    ul.columns-names\n      each column in columns\n        li\n          label\n            input(type=\"checkbox\", name=\"columns[\" + column.column_name + \"]\", value= column.column_name)\n            = column.column_name\n  p\n    label(for=\"index_uniq_field\") Uniq\n    input#index_uniq_field(type=\"checkbox\", name=\"uniq\", value=\"1\")\n\n  p\n    label(for=\"index_method_field\") Index Type\n    select#index_method_field(name=\"method\")\n      option(value=\"btree\") btree\n      option(value=\"hash\") hash\n      option(value=\"gist\") gist\n      option(value=\"spgist\") spgist\n      option(value=\"gin\") gin\n      option(value=\"brin\") brin\n    br\n    a(href=\"https://www.citusdata.com/blog/2017/10/17/tour-of-postgres-index-types/\" class=\"external docs-link\") About Index Types\n\n  input.pseudo-hidden(type=\"submit\")\n  p.buttons\n    button.ok Add Index\n    button.cancel Cancel\n";
exports["dialogs/json_viewer"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade":".json-viewer-container\n  .json-viewer-toolbar\n    .json-mode-switch.segmented-control\n      button.btn-mode.active(type=\"button\" data-mode=\"tree\")\n        span.mode-icon 🌲\n        span.mode-label Tree\n      button.btn-mode(type=\"button\" data-mode=\"code\")\n        span.mode-icon 📝\n        span.mode-label Code\n\n    .json-toolbar-actions\n      .tree-actions\n        input.json-search-input(type=\"search\" placeholder=\"Filter keys \u002F values...\")\n        button.btn-small.btn-expand-all(type=\"button\" title=\"Expand all nodes\") Expand All\n        button.btn-small.btn-collapse-all(type=\"button\" title=\"Collapse all nodes\") Collapse All\n      .code-actions(style=\"display: none;\")\n        button.btn-small.btn-prettify(type=\"button\" title=\"Format JSON with 2 spaces\") Prettify\n        button.btn-small.btn-minify(type=\"button\" title=\"Minify JSON\") Minify\n      button.btn-small.btn-copy-json(type=\"button\" title=\"Copy JSON to clipboard\") Copy JSON\n\n  .json-validation-error(style=\"display: none;\")\n\n  .json-viewer-body\n    .json-tree-wrapper\n      .json-tree-content\n    .json-code-wrapper(style=\"display: none;\")\n      textarea.json-code-textarea\n\n  .json-viewer-footer\n    .json-footer-left\n      if !readOnly && fieldType && fieldType.is_nullable\n        label.json-null-label\n          input.value-is-null(type=\"checkbox\" name=\"value_is_null\" value=\"true\" checked=(value === null))\n          span Set NULL\n      span.json-path-breadcrumb(title=\"Click to copy path\") Path: $\n    .json-footer-right\n      if !readOnly\n        button.ok(type=\"button\") Save\n        button.cancel(type=\"button\") Cancel\n      else\n        button.cancel(type=\"button\") Close\n"};
;
    var locals_for_with = (locals || {});
    
    (function (fieldType, readOnly, value) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"json-viewer-container\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"json-viewer-toolbar\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"json-mode-switch segmented-control\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Cbutton class=\"btn-mode active\" type=\"button\" data-mode=\"tree\"\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\u003Cspan class=\"mode-icon\"\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "🌲\u003C\u002Fspan\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\u003Cspan class=\"mode-label\"\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Tree\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Cbutton class=\"btn-mode\" type=\"button\" data-mode=\"code\"\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\u003Cspan class=\"mode-icon\"\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "📝\u003C\u002Fspan\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\u003Cspan class=\"mode-label\"\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Code\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"json-toolbar-actions\"\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"tree-actions\"\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n        \u003Cinput class=\"json-search-input\" type=\"search\" placeholder=\"Filter keys \u002F values...\"\u002F\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"btn-small btn-expand-all\" type=\"button\" title=\"Expand all nodes\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Expand All\u003C\u002Fbutton\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"btn-small btn-collapse-all\" type=\"button\" title=\"Collapse all nodes\"\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Collapse All\u003C\u002Fbutton\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"code-actions\" style=\"display: none;\"\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"btn-small btn-prettify\" type=\"button\" title=\"Format JSON with 2 spaces\"\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Prettify\u003C\u002Fbutton\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"btn-small btn-minify\" type=\"button\" title=\"Minify JSON\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Minify\u003C\u002Fbutton\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Cbutton class=\"btn-small btn-copy-json\" type=\"button\" title=\"Copy JSON to clipboard\"\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Copy JSON\u003C\u002Fbutton\u003E\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"json-validation-error\" style=\"display: none;\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"json-viewer-body\"\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"json-tree-wrapper\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"json-tree-content\"\u003E\u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"json-code-wrapper\" style=\"display: none;\"\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Ctextarea class=\"json-code-textarea\"\u003E\u003C\u002Ftextarea\u003E\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"json-viewer-footer\"\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"json-footer-left\"\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
if (!readOnly && fieldType && fieldType.is_nullable) {
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Clabel class=\"json-null-label\"\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n        \u003Cinput" + (" class=\"value-is-null\""+" type=\"checkbox\" name=\"value_is_null\" value=\"true\""+pug.attr("checked", (value === null), true, false)) + "\u002F\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Set NULL\u003C\u002Fspan\u003E\n      \u003C\u002Flabel\u003E";
}
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\u003Cspan class=\"json-path-breadcrumb\" title=\"Click to copy path\"\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Path: $\u003C\u002Fspan\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"json-footer-right\"\u003E";
;pug_debug_line = 37;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
if (!readOnly) {
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Cbutton class=\"ok\" type=\"button\"\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Save\u003C\u002Fbutton\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Cbutton class=\"cancel\" type=\"button\"\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Cancel\u003C\u002Fbutton\u003E";
}
else {
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "\n      \u003Cbutton class=\"cancel\" type=\"button\"\u003E";
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fjson_viewer.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E";
}
pug_html = pug_html + "\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "fieldType" in locals_for_with ?
        locals_for_with.fieldType :
        typeof fieldType !== 'undefined' ? fieldType : undefined, "readOnly" in locals_for_with ?
        locals_for_with.readOnly :
        typeof readOnly !== 'undefined' ? readOnly : undefined, "value" in locals_for_with ?
        locals_for_with.value :
        typeof value !== 'undefined' ? value : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/json_viewer"].content = ".json-viewer-container\n  .json-viewer-toolbar\n    .json-mode-switch.segmented-control\n      button.btn-mode.active(type=\"button\" data-mode=\"tree\")\n        span.mode-icon 🌲\n        span.mode-label Tree\n      button.btn-mode(type=\"button\" data-mode=\"code\")\n        span.mode-icon 📝\n        span.mode-label Code\n\n    .json-toolbar-actions\n      .tree-actions\n        input.json-search-input(type=\"search\" placeholder=\"Filter keys / values...\")\n        button.btn-small.btn-expand-all(type=\"button\" title=\"Expand all nodes\") Expand All\n        button.btn-small.btn-collapse-all(type=\"button\" title=\"Collapse all nodes\") Collapse All\n      .code-actions(style=\"display: none;\")\n        button.btn-small.btn-prettify(type=\"button\" title=\"Format JSON with 2 spaces\") Prettify\n        button.btn-small.btn-minify(type=\"button\" title=\"Minify JSON\") Minify\n      button.btn-small.btn-copy-json(type=\"button\" title=\"Copy JSON to clipboard\") Copy JSON\n\n  .json-validation-error(style=\"display: none;\")\n\n  .json-viewer-body\n    .json-tree-wrapper\n      .json-tree-content\n    .json-code-wrapper(style=\"display: none;\")\n      textarea.json-code-textarea\n\n  .json-viewer-footer\n    .json-footer-left\n      if !readOnly && fieldType && fieldType.is_nullable\n        label.json-null-label\n          input.value-is-null(type=\"checkbox\" name=\"value_is_null\" value=\"true\" checked=(value === null))\n          span Set NULL\n      span.json-path-breadcrumb(title=\"Click to copy path\") Path: $\n    .json-footer-right\n      if !readOnly\n        button.ok(type=\"button\") Save\n        button.cancel(type=\"button\") Cancel\n      else\n        button.cancel(type=\"button\") Close\n";
exports["dialogs/list_languages"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade":".rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th name\n          th trusted\n      tbody\n        each lang in langs\n          tr\n            td= lang.lanname\n            td= lang.lanpltrusted ? \"Yes\" : \"No\"\n\np\n  = \"You can add and remove languages on extension tab\"\n\np.buttons\n  button.cancel Close\n\n"};
;
    var locals_for_with = (locals || {});
    
    (function (langs) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "name\u003C\u002Fth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "trusted\u003C\u002Fth\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
// iterate langs
;(function(){
  var $$obj = langs;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var lang = $$obj[pug_index0];
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = lang.lanname) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = lang.lanpltrusted ? "Yes" : "No") ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var lang = $$obj[pug_index0];
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = lang.lanname) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = lang.lanpltrusted ? "Yes" : "No") ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n\u003Cp\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "You can add and remove languages on extension tab") ? "" : pug_interp)) + "\n\u003C\u002Fp\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n\u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Flist_languages.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n\u003C\u002Fp\u003E";
    }.call(this, "langs" in locals_for_with ?
        locals_for_with.langs :
        typeof langs !== 'undefined' ? langs : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/list_languages"].content = ".rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th name\n          th trusted\n      tbody\n        each lang in langs\n          tr\n            td= lang.lanname\n            td= lang.lanpltrusted ? \"Yes\" : \"No\"\n\np\n  = \"You can add and remove languages on extension tab\"\n\np.buttons\n  button.cancel Close\n\n";
exports["dialogs/new_database"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade":"form\n  p\n    label Database\n    input(type=\"text\" name=\"dbname\")\n  p\n    label Template\n    select.template(name=\"template\")\n  p\n    label Encoding\n    select.encoding(name=\"encoding\")\n\n    input.pseudo-hidden(type=\"submit\")\n  p.buttons\n    button.ok Create Database\n    button.cancel Cancel\n"};
var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n\u003Cform\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "Database\u003C\u002Flabel\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n    \u003Cinput type=\"text\" name=\"dbname\"\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "Template\u003C\u002Flabel\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n    \u003Cselect class=\"template\" name=\"template\"\u003E\u003C\u002Fselect\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "Encoding\u003C\u002Flabel\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n    \u003Cselect class=\"encoding\" name=\"encoding\"\u003E\u003C\u002Fselect\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n    \u003Cinput class=\"pseudo-hidden\" type=\"submit\"\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "Create Database\u003C\u002Fbutton\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_database.jade";
pug_html = pug_html + "Cancel\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E\n\u003C\u002Fform\u003E";} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/new_database"].content = "form\n  p\n    label Database\n    input(type=\"text\" name=\"dbname\")\n  p\n    label Template\n    select.template(name=\"template\")\n  p\n    label Encoding\n    select.encoding(name=\"encoding\")\n\n    input.pseudo-hidden(type=\"submit\")\n  p.buttons\n    button.ok Create Database\n    button.cancel Cancel\n";
exports["dialogs/new_snippet"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade":"form\n  p.input\n    label Snippet Name\n    input(name=\"snippet_name\", value=snippet_name type=\"text\")\n\n  p.input\n    label Description\n    textarea(name=\"description\" class=\"snippet-description\")= description\n\n  code.snippet-sql\n    = code\n\n  input.pseudo-hidden(name=\"sql\" value=code)\n  input.pseudo-hidden(type=\"submit\")\n  p.buttons\n    button.ok= buttonText || \"Create Snippet\"\n    button.cancel cancel"};
;
    var locals_for_with = (locals || {});
    
    (function (buttonText, code, description, snippet_name) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n\u003Cform\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n  \u003Cp class=\"input\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "Snippet Name\u003C\u002Flabel\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n    \u003Cinput" + (" name=\"snippet_name\""+pug.attr("value", snippet_name, true, false)+" type=\"text\"") + "\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n  \u003Cp class=\"input\"\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "Description\u003C\u002Flabel\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n    \u003Ctextarea class=\"snippet-description\" name=\"description\"\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = description) ? "" : pug_interp)) + "\u003C\u002Ftextarea\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\u003Ccode class=\"snippet-sql\"\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = code) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n  \u003Cinput" + (" class=\"pseudo-hidden\""+" name=\"sql\""+pug.attr("value", code, true, false)) + "\u002F\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n  \u003Cinput class=\"pseudo-hidden\" type=\"submit\"\u002F\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = buttonText || "Create Snippet") ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_snippet.jade";
pug_html = pug_html + "cancel\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E\n\u003C\u002Fform\u003E";
    }.call(this, "buttonText" in locals_for_with ?
        locals_for_with.buttonText :
        typeof buttonText !== 'undefined' ? buttonText : undefined, "code" in locals_for_with ?
        locals_for_with.code :
        typeof code !== 'undefined' ? code : undefined, "description" in locals_for_with ?
        locals_for_with.description :
        typeof description !== 'undefined' ? description : undefined, "snippet_name" in locals_for_with ?
        locals_for_with.snippet_name :
        typeof snippet_name !== 'undefined' ? snippet_name : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/new_snippet"].content = "form\n  p.input\n    label Snippet Name\n    input(name=\"snippet_name\", value=snippet_name type=\"text\")\n\n  p.input\n    label Description\n    textarea(name=\"description\" class=\"snippet-description\")= description\n\n  code.snippet-sql\n    = code\n\n  input.pseudo-hidden(name=\"sql\" value=code)\n  input.pseudo-hidden(type=\"submit\")\n  p.buttons\n    button.ok= buttonText || \"Create Snippet\"\n    button.cancel cancel";
exports["dialogs/new_table"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade":"form\n  p\n    label Table name\n    input(name=\"name\" type=\"text\")\n\n  p\n    label Tablespace\n    select(name=\"tablespace\")\n\n  input.pseudo-hidden(type=\"submit\")\n\n  p.buttons\n    button.ok Create Table\n    button.cancel Cancel\n"};
var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n\u003Cform\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "Table name\u003C\u002Flabel\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n    \u003Cinput name=\"name\" type=\"text\"\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "Tablespace\u003C\u002Flabel\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n    \u003Cselect name=\"tablespace\"\u003E\u003C\u002Fselect\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n  \u003Cinput class=\"pseudo-hidden\" type=\"submit\"\u002F\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "Create Table\u003C\u002Fbutton\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fnew_table.jade";
pug_html = pug_html + "Cancel\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E\n\u003C\u002Fform\u003E";} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/new_table"].content = "form\n  p\n    label Table name\n    input(name=\"name\" type=\"text\")\n\n  p\n    label Tablespace\n    select(name=\"tablespace\")\n\n  input.pseudo-hidden(type=\"submit\")\n\n  p.buttons\n    button.ok Create Table\n    button.cancel Cancel\n";
exports["dialogs/related_records"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade":"if queryOptions\n  .related-record-target\n    span.label References:\n    = \" \"\n    code.target-ref= (queryOptions.schema ? queryOptions.schema + '.' : '') + queryOptions.table + ' (' + queryOptions.column + ' = ' + queryOptions.value + ')'\n\nif data && data.rows && data.rows.length\n  each row in data.rows\n    table\n      each field in data.fields\n        tr\n          td= field.name\n          td!= formatCellFromSelect(row[field.name], field)\nelse\n  p.no-records No related records found\n\np.buttons\n  button.ok Apply Filters\n  button.cancel Close\n"};
;
    var locals_for_with = (locals || {});
    
    (function (data, formatCellFromSelect, queryOptions) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
if (queryOptions) {
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"related-record-target\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\u003Cspan class=\"label\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "References:\u003C\u002Fspan\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = " ") ? "" : pug_interp));
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\u003Ccode class=\"target-ref\"\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = (queryOptions.schema ? queryOptions.schema + '.' : '') + queryOptions.table + ' (' + queryOptions.column + ' = ' + queryOptions.value + ')') ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\n\u003C\u002Fdiv\u003E";
}
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
if (data && data.rows && data.rows.length) {
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
// iterate data.rows
;(function(){
  var $$obj = data.rows;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var row = $$obj[pug_index0];
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n\u003Ctable\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
// iterate data.fields
;(function(){
  var $$obj = data.fields;
  if ('number' == typeof $$obj.length) {
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var field = $$obj[pug_index1];
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = field.name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + (null == (pug_interp = formatCellFromSelect(row[field.name], field)) ? "" : pug_interp) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index1 in $$obj) {
      $$l++;
      var field = $$obj[pug_index1];
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = field.name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + (null == (pug_interp = formatCellFromSelect(row[field.name], field)) ? "" : pug_interp) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n\u003C\u002Ftable\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var row = $$obj[pug_index0];
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n\u003Ctable\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
// iterate data.fields
;(function(){
  var $$obj = data.fields;
  if ('number' == typeof $$obj.length) {
      for (var pug_index2 = 0, $$l = $$obj.length; pug_index2 < $$l; pug_index2++) {
        var field = $$obj[pug_index2];
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = field.name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + (null == (pug_interp = formatCellFromSelect(row[field.name], field)) ? "" : pug_interp) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index2 in $$obj) {
      $$l++;
      var field = $$obj[pug_index2];
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = field.name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + (null == (pug_interp = formatCellFromSelect(row[field.name], field)) ? "" : pug_interp) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n\u003C\u002Ftable\u003E";
    }
  }
}).call(this);

}
else {
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n\u003Cp class=\"no-records\"\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "No related records found\u003C\u002Fp\u003E";
}
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n\u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "Apply Filters\u003C\u002Fbutton\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Frelated_records.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n\u003C\u002Fp\u003E";
    }.call(this, "data" in locals_for_with ?
        locals_for_with.data :
        typeof data !== 'undefined' ? data : undefined, "formatCellFromSelect" in locals_for_with ?
        locals_for_with.formatCellFromSelect :
        typeof formatCellFromSelect !== 'undefined' ? formatCellFromSelect : undefined, "queryOptions" in locals_for_with ?
        locals_for_with.queryOptions :
        typeof queryOptions !== 'undefined' ? queryOptions : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/related_records"].content = "if queryOptions\n  .related-record-target\n    span.label References:\n    = \" \"\n    code.target-ref= (queryOptions.schema ? queryOptions.schema + '.' : '') + queryOptions.table + ' (' + queryOptions.column + ' = ' + queryOptions.value + ')'\n\nif data && data.rows && data.rows.length\n  each row in data.rows\n    table\n      each field in data.fields\n        tr\n          td= field.name\n          td!= formatCellFromSelect(row[field.name], field)\nelse\n  p.no-records No related records found\n\np.buttons\n  button.ok Apply Filters\n  button.cancel Close\n";
exports["dialogs/show_sql"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade":".show-sql-container\n  code.result.pgsql= code\n\n  .explain-plan-container(style=\"display: none;\")\n    .explain-plan-header\n      strong.explain-title Query Execution Plan\n      span.explain-status\n    pre.explain-plan-output\n\np.buttons\n  button.btn-explain-plan(title=\"Run EXPLAIN (BUFFERS) without executing query\") Explain\n  button.btn-explain-analyze(title=\"Run EXPLAIN (ANALYZE, BUFFERS) safely inside a transaction\") Explain Analyze\n  button.btn-open-query-tab(title=\"Open and edit this query in Query tab\") Open in Query Tab\n  button.copy-sql Copy\n  button.cancel Close"};
;
    var locals_for_with = (locals || {});
    
    (function (code) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"show-sql-container\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\u003Ccode class=\"result pgsql\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = code) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"explain-plan-container\" style=\"display: none;\"\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"explain-plan-header\"\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\u003Cstrong class=\"explain-title\"\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "Query Execution Plan\u003C\u002Fstrong\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\u003Cspan class=\"explain-status\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\n    \u003Cpre class=\"explain-plan-output\"\u003E\u003C\u002Fpre\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\n\u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"btn-explain-plan\" title=\"Run EXPLAIN (BUFFERS) without executing query\"\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "Explain\u003C\u002Fbutton\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"btn-explain-analyze\" title=\"Run EXPLAIN (ANALYZE, BUFFERS) safely inside a transaction\"\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "Explain Analyze\u003C\u002Fbutton\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"btn-open-query-tab\" title=\"Open and edit this query in Query tab\"\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "Open in Query Tab\u003C\u002Fbutton\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"copy-sql\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "Copy\u003C\u002Fbutton\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fshow_sql.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n\u003C\u002Fp\u003E";
    }.call(this, "code" in locals_for_with ?
        locals_for_with.code :
        typeof code !== 'undefined' ? code : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/show_sql"].content = ".show-sql-container\n  code.result.pgsql= code\n\n  .explain-plan-container(style=\"display: none;\")\n    .explain-plan-header\n      strong.explain-title Query Execution Plan\n      span.explain-status\n    pre.explain-plan-output\n\np.buttons\n  button.btn-explain-plan(title=\"Run EXPLAIN (BUFFERS) without executing query\") Explain\n  button.btn-explain-analyze(title=\"Run EXPLAIN (ANALYZE, BUFFERS) safely inside a transaction\") Explain Analyze\n  button.btn-open-query-tab(title=\"Open and edit this query in Query tab\") Open in Query Tab\n  button.copy-sql Copy\n  button.cancel Close";
exports["dialogs/user_form"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade":"form\n  p\n    label Name\n    input(name=\"username\", value=user.rolname type=\"text\")\n  p\n    label Password\n    input(name=\"password\" type=\"text\")\n  \u002F\u002Fp\n  \u002F\u002F  label Password (again)\n  \u002F\u002F  input(name=\"password_again\")\n  p\n    label\n      input(type=\"checkbox\" name=\"admin\" value=\"1\" checked=!!user.rolsuper)\n      = \"Admin?\"\n  input.pseudo-hidden(type=\"submit\")\n  p.buttons\n    button.ok= buttonText || \"Create User\"\n    button.cancel cancel\n"};
;
    var locals_for_with = (locals || {});
    
    (function (buttonText, user) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n\u003Cform\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "Name\u003C\u002Flabel\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n    \u003Cinput" + (" name=\"username\""+pug.attr("value", user.rolname, true, false)+" type=\"text\"") + "\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "Password\u003C\u002Flabel\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n    \u003Cinput name=\"password\" type=\"text\"\u002F\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n  \u003C!--p--\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n  \u003C!--  label Password (again)--\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n  \u003C!--  input(name=\"password_again\")--\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n    \u003Clabel\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n      \u003Cinput" + (" type=\"checkbox\" name=\"admin\" value=\"1\""+pug.attr("checked", !!user.rolsuper, true, false)) + "\u002F\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Admin?") ? "" : pug_interp)) + "\n    \u003C\u002Flabel\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n  \u003Cinput class=\"pseudo-hidden\" type=\"submit\"\u002F\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n  \u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"ok\"\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = buttonText || "Create User") ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_form.jade";
pug_html = pug_html + "cancel\u003C\u002Fbutton\u003E\n  \u003C\u002Fp\u003E\n\u003C\u002Fform\u003E";
    }.call(this, "buttonText" in locals_for_with ?
        locals_for_with.buttonText :
        typeof buttonText !== 'undefined' ? buttonText : undefined, "user" in locals_for_with ?
        locals_for_with.user :
        typeof user !== 'undefined' ? user : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/user_form"].content = "form\n  p\n    label Name\n    input(name=\"username\", value=user.rolname type=\"text\")\n  p\n    label Password\n    input(name=\"password\" type=\"text\")\n  //p\n  //  label Password (again)\n  //  input(name=\"password_again\")\n  p\n    label\n      input(type=\"checkbox\" name=\"admin\" value=\"1\" checked=!!user.rolsuper)\n      = \"Admin?\"\n  input.pseudo-hidden(type=\"submit\")\n  p.buttons\n    button.ok= buttonText || \"Create User\"\n    button.cancel cancel\n";
exports["dialogs/user_grants"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade":".rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th Schema\n          th Name\n          th Type\n          th Permissions\n      tbody\n        each table in grants\n          tr\n            td= table.table_schema\n            td= table.table_name\n            td= relType(table.table_type)\n            td= tableGrantsDesc(table.privileges)\n\np.buttons\n  button.cancel OK\n"};
;
    var locals_for_with = (locals || {});
    
    (function (grants, relType, tableGrantsDesc) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "Schema\u003C\u002Fth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "Name\u003C\u002Fth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "Type\u003C\u002Fth\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "Permissions\u003C\u002Fth\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
// iterate grants
;(function(){
  var $$obj = grants;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var table = $$obj[pug_index0];
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = table.table_schema) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = table.table_name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = relType(table.table_type)) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = tableGrantsDesc(table.privileges)) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var table = $$obj[pug_index0];
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = table.table_schema) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = table.table_name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = relType(table.table_type)) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = tableGrantsDesc(table.privileges)) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n\u003Cp class=\"buttons\"\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"cancel\"\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fdialogs\u002Fuser_grants.jade";
pug_html = pug_html + "OK\u003C\u002Fbutton\u003E\n\u003C\u002Fp\u003E";
    }.call(this, "grants" in locals_for_with ?
        locals_for_with.grants :
        typeof grants !== 'undefined' ? grants : undefined, "relType" in locals_for_with ?
        locals_for_with.relType :
        typeof relType !== 'undefined' ? relType : undefined, "tableGrantsDesc" in locals_for_with ?
        locals_for_with.tableGrantsDesc :
        typeof tableGrantsDesc !== 'undefined' ? tableGrantsDesc : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["dialogs/user_grants"].content = ".rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th Schema\n          th Name\n          th Type\n          th Permissions\n      tbody\n        each table in grants\n          tr\n            td= table.table_schema\n            td= table.table_name\n            td= relType(table.table_type)\n            td= tableGrantsDesc(table.privileges)\n\np.buttons\n  button.cancel OK\n";
exports["extensions_tab"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade":".rescol-wrapper\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th Name\n          th Default Version\n          th Installed Version\n          th\n      tbody\n        each column in rows\n          tr\n            td= column.name\n            td= column.default_version\n            td\n              if column.installed_version\n                strong= column.installed_version\n                button.native-look(exec=\"uninstall('\" + column.name + \"')\") Uninstall\n              else\n                button.native-look(exec=\"install('\" + column.name + \"')\") Install\n            td= column.comment"};
;
    var locals_for_with = (locals || {});
    
    (function (rows) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "Name\u003C\u002Fth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "Default Version\u003C\u002Fth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "Installed Version\u003C\u002Fth\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E\u003C\u002Fth\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
// iterate rows
;(function(){
  var $$obj = rows;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var column = $$obj[pug_index0];
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.default_version) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
if (column.installed_version) {
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.installed_version) ? "" : pug_interp)) + "\u003C\u002Fstrong\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n            \u003Cbutton" + (" class=\"native-look\""+pug.attr("exec", "uninstall('" + column.name + "')", true, false)) + "\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "Uninstall\u003C\u002Fbutton\u003E";
}
else {
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n            \u003Cbutton" + (" class=\"native-look\""+pug.attr("exec", "install('" + column.name + "')", true, false)) + "\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "Install\u003C\u002Fbutton\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.comment) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var column = $$obj[pug_index0];
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.default_version) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
if (column.installed_version) {
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.installed_version) ? "" : pug_interp)) + "\u003C\u002Fstrong\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n            \u003Cbutton" + (" class=\"native-look\""+pug.attr("exec", "uninstall('" + column.name + "')", true, false)) + "\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "Uninstall\u003C\u002Fbutton\u003E";
}
else {
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n            \u003Cbutton" + (" class=\"native-look\""+pug.attr("exec", "install('" + column.name + "')", true, false)) + "\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "Install\u003C\u002Fbutton\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fextensions_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.comment) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "rows" in locals_for_with ?
        locals_for_with.rows :
        typeof rows !== 'undefined' ? rows : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["extensions_tab"].content = ".rescol-wrapper\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th Name\n          th Default Version\n          th Installed Version\n          th\n      tbody\n        each column in rows\n          tr\n            td= column.name\n            td= column.default_version\n            td\n              if column.installed_version\n                strong= column.installed_version\n                button.native-look(exec=\"uninstall('\" + column.name + \"')\") Uninstall\n              else\n                button.native-look(exec=\"install('\" + column.name + \"')\") Install\n            td= column.comment";
exports["help"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade":".help-screen\n  .sidebar\n    h4 Help\n    ul\n      li\n        a(page=\"about-postbird\") About Postbird\n      li\n        a(page=\"get-postgres\") Get Postgres\n      \u002F\u002Fli\n      \u002F\u002F  a(page=\"sql-basics\") SQL basics\n\n  .content\n    .page.about-postbird\n      h2 About Postbird\n\n      p.logo\n        img(src=\"public\u002Fimages\u002Ficon.png\")\n      p.\n        Postbird is a cross-platform PostgreSQL GUI client, written in TypeScript, runs with Electrobun\n      p\n        = \"Source code at \"\n        != link_to(\"github.com\u002Fpaxa\u002Fpostbird\", \"https:\u002F\u002Fgithub.com\u002Fpaxa\u002Fpostbird\", {class: \"external\"})\n\n      br\n      p\n        = `Postbird version: ${electron.remote.app.getVersion ? electron.remote.app.getVersion() : '0.9.2'}`\n        br\n        = `Runtime: Electrobun (Bun ${(typeof process !== 'undefined' && process.versions && process.versions.bun) || (typeof electron !== 'undefined' && electron.remote && electron.remote.process && electron.remote.process.versions && electron.remote.process.versions.bun) || '1.2.0'})`\n        br\n        != `pg_dump version: \u003Cspan class=\"pg_dump_version\"\u003E...\u003C\u002Fspan\u003E`\n        br\n        != `psql version: \u003Cspan class=\"psql_version\"\u003E...\u003C\u002Fspan\u003E`\n\n    .page.get-postgres\n      h2 Get Postgres\n\n      article\n        h5 Postgres.app\n        p\n          = \"Postgres.app is a simple, native Mac OS X app that runs in the menubar without the need of an installer. \"\n          = \"Open the app, and you have a PostgreSQL server ready and awaiting new connections. \"\n          = \"Close the app, and the server shuts down. \"\n        a.download.external(href=\"http:\u002F\u002Fpostgresapp.com\u002F\") Download\n\n      article\n        h5 Postgres Graphical installer\n        p\n          = \"An installer is available for Mac OS X that includes PostgreSQL, pgAdmin and \"\n          = \"the StackBuilder utility for installation of additional packages.\"\n        a.download.external(href=\"http:\u002F\u002Fwww.enterprisedb.com\u002Fproducts-services-training\u002Fpgdownload#osx\") Download\n\n      article\n        h5 Using Homebrew\n\n        p\n          code brew install postgresql\n"};
;
    var locals_for_with = (locals || {});
    
    (function (electron, link_to, process) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"help-screen\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"sidebar\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n    \u003Ch4\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "Help\u003C\u002Fh4\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n    \u003Cul\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Cli\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\u003Ca page=\"about-postbird\"\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "About Postbird\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Cli\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\u003Ca page=\"get-postgres\"\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "Get Postgres\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003C!--li--\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003C!--  a(page=\"sql-basics\") SQL basics--\u003E\n    \u003C\u002Ful\u003E\n  \u003C\u002Fdiv\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"content\"\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"page about-postbird\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Ch2\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "About Postbird\u003C\u002Fh2\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Cp class=\"logo\"\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\u003Cimg src=\"public\u002Fimages\u002Ficon.png\"\u002F\u003E\u003C\u002Fp\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Cp\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "Postbird is a cross-platform PostgreSQL GUI client, written in TypeScript, runs with Electrobun\u003C\u002Fp\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Cp\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Source code at ") ? "" : pug_interp));
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (null == (pug_interp = link_to("github.com/paxa/postbird", "https://github.com/paxa/postbird", {class: "external"})) ? "" : pug_interp) + "\n      \u003C\u002Fp\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Cp\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = `Postbird version: ${electron.remote.app.getVersion ? electron.remote.app.getVersion() : '0.9.2'}`) ? "" : pug_interp));
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = `Runtime: Electrobun (Bun ${(typeof process !== 'undefined' && process.versions && process.versions.bun) || (typeof electron !== 'undefined' && electron.remote && electron.remote.process && electron.remote.process.versions && electron.remote.process.versions.bun) || '1.2.0'})`) ? "" : pug_interp));
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (null == (pug_interp = `pg_dump version: <span class="pg_dump_version">...</span>`) ? "" : pug_interp);
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (null == (pug_interp = `psql version: <span class="psql_version">...</span>`) ? "" : pug_interp) + "\n      \u003C\u002Fp\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"page get-postgres\"\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Ch2\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "Get Postgres\u003C\u002Fh2\u003E";
;pug_debug_line = 37;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Carticle\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n        \u003Ch5\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "Postgres.app\u003C\u002Fh5\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n        \u003Cp\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Postgres.app is a simple, native Mac OS X app that runs in the menubar without the need of an installer. ") ? "" : pug_interp));
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Open the app, and you have a PostgreSQL server ready and awaiting new connections. ") ? "" : pug_interp));
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Close the app, and the server shuts down. ") ? "" : pug_interp)) + "\n        \u003C\u002Fp\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\u003Ca class=\"download external\" href=\"http:\u002F\u002Fpostgresapp.com\u002F\"\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "Download\u003C\u002Fa\u003E\n      \u003C\u002Farticle\u003E";
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Carticle\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n        \u003Ch5\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "Postgres Graphical installer\u003C\u002Fh5\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n        \u003Cp\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "An installer is available for Mac OS X that includes PostgreSQL, pgAdmin and ") ? "" : pug_interp));
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "the StackBuilder utility for installation of additional packages.") ? "" : pug_interp)) + "\n        \u003C\u002Fp\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\u003Ca class=\"download external\" href=\"http:\u002F\u002Fwww.enterprisedb.com\u002Fproducts-services-training\u002Fpgdownload#osx\"\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "Download\u003C\u002Fa\u003E\n      \u003C\u002Farticle\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n      \u003Carticle\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n        \u003Ch5\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "Using Homebrew\u003C\u002Fh5\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\n        \u003Cp\u003E";
;pug_debug_line = 56;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "\u003Ccode\u003E";
;pug_debug_line = 56;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhelp.jade";
pug_html = pug_html + "brew install postgresql\u003C\u002Fcode\u003E\u003C\u002Fp\u003E\n      \u003C\u002Farticle\u003E\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "electron" in locals_for_with ?
        locals_for_with.electron :
        typeof electron !== 'undefined' ? electron : undefined, "link_to" in locals_for_with ?
        locals_for_with.link_to :
        typeof link_to !== 'undefined' ? link_to : undefined, "process" in locals_for_with ?
        locals_for_with.process :
        typeof process !== 'undefined' ? process : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["help"].content = ".help-screen\n  .sidebar\n    h4 Help\n    ul\n      li\n        a(page=\"about-postbird\") About Postbird\n      li\n        a(page=\"get-postgres\") Get Postgres\n      //li\n      //  a(page=\"sql-basics\") SQL basics\n\n  .content\n    .page.about-postbird\n      h2 About Postbird\n\n      p.logo\n        img(src=\"public/images/icon.png\")\n      p.\n        Postbird is a cross-platform PostgreSQL GUI client, written in TypeScript, runs with Electrobun\n      p\n        = \"Source code at \"\n        != link_to(\"github.com/paxa/postbird\", \"https://github.com/paxa/postbird\", {class: \"external\"})\n\n      br\n      p\n        = `Postbird version: ${electron.remote.app.getVersion ? electron.remote.app.getVersion() : '0.9.2'}`\n        br\n        = `Runtime: Electrobun (Bun ${(typeof process !== 'undefined' && process.versions && process.versions.bun) || (typeof electron !== 'undefined' && electron.remote && electron.remote.process && electron.remote.process.versions && electron.remote.process.versions.bun) || '1.2.0'})`\n        br\n        != `pg_dump version: <span class=\"pg_dump_version\">...</span>`\n        br\n        != `psql version: <span class=\"psql_version\">...</span>`\n\n    .page.get-postgres\n      h2 Get Postgres\n\n      article\n        h5 Postgres.app\n        p\n          = \"Postgres.app is a simple, native Mac OS X app that runs in the menubar without the need of an installer. \"\n          = \"Open the app, and you have a PostgreSQL server ready and awaiting new connections. \"\n          = \"Close the app, and the server shuts down. \"\n        a.download.external(href=\"http://postgresapp.com/\") Download\n\n      article\n        h5 Postgres Graphical installer\n        p\n          = \"An installer is available for Mac OS X that includes PostgreSQL, pgAdmin and \"\n          = \"the StackBuilder utility for installation of additional packages.\"\n        a.download.external(href=\"http://www.enterprisedb.com/products-services-training/pgdownload#osx\") Download\n\n      article\n        h5 Using Homebrew\n\n        p\n          code brew install postgresql\n";
exports["history"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade":".history-window\n  header\n    button.native-look.reload-btn Reload\n    button.native-look.clear-btn Clear\n    button.native-look.cancel.close-history-btn(style=\"float: right\") Close\n  ul\n    each event in events\n      if event.type == \"sql.start\" && event.args[0].state != 'running'\n        - \u002F\u002F do nothing\n      else\n        li\n          time= timeFormat(new Date(event.time))\n          .event-info\n            if event.type == \"sql.start\" && event.args[0].state == 'running'\n              - var query = event.args[0]\n              strong Running\n              .sql.running\n                code.pgsql= \"SQL: \" + query.sql\n\n            else if event.type == \"sql.failed\"\n              - var query = event.args[0]\n              .sql.failed\n                code.pgsql= \"SQL: \" + query.sql\n                span.error= JSON.stringify(query.error, null, 2)\n                span.exec-time= \"(\" + execTime(query.time) + \")\"\n\n            else if event.type == \"sql.success\"\n              - var query = event.args[0]\n              .sql.success\n                code.pgsql= \"SQL: \" + query.sql\n                span.exec-time= \"(\" + execTime(query.time) + \")\"\n\n            else if event.type == \"connect.success\"\n              - var opts = event.args[0]\n              = \"Connected to server \"\n              if opts\n                code.pgsql\n                  = opts.user + (opts.password ? \":\u003Cpassword\u003E\" : \"\") + \"@\" + opts.host + \":\" + opts.port\n                  if opts.database\n                    = \"\u002F\" + opts.database\n\n            else if event.type == \"connect.error\"\n              - var opts = event.args[1]\n              = \"Failed connect to server \"\n              code.pgsql\n                = opts.user + (opts.password ? \":\u003Cpassword\u003E\" : \"\") + \"@\" + opts.host + \":\" + opts.port\n                if opts.database\n                  = \"\u002F\" + opts.database\n              span.error= event.args[2].message || event.args[2]\n\n            else if event.type == \"exec.start\"\n              strong Executing\n              .exec.start\n                code= event.args[0].command\n\n            else if event.type == \"exec.finish\"\n              strong Complete\n              .exec.finish\n                code= event.args[0].command\n                span.exec-time= \"(\" + execTime(event.args[0].time) + \")\"\n\n            else\n              .event\n                = \"~\"\n                = event.type\n                = \" \"\n                = JSON.stringify(event.args, null, 2)\n"};
;
    var locals_for_with = (locals || {});
    
    (function (Date, JSON, events, execTime, timeFormat) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"history-window\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n  \u003Cheader\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"native-look reload-btn\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "Reload\u003C\u002Fbutton\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"native-look clear-btn\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "Clear\u003C\u002Fbutton\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n    \u003Cbutton class=\"native-look cancel close-history-btn\" style=\"float: right\"\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "Close\u003C\u002Fbutton\u003E\n  \u003C\u002Fheader\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n  \u003Cul\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
// iterate events
;(function(){
  var $$obj = events;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var event = $$obj[pug_index0];
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
if (event.type == "sql.start" && event.args[0].state != 'running') {
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
// do nothing
}
else {
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n    \u003Cli\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n      \u003Ctime\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = timeFormat(new Date(event.time))) ? "" : pug_interp)) + "\u003C\u002Ftime\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"event-info\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
if (event.type == "sql.start" && event.args[0].state == 'running') {
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
var query = event.args[0]
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "Running\u003C\u002Fstrong\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"sql running\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode class=\"pgsql\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "SQL: " + query.sql) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\u003C\u002Fdiv\u003E";
}
else
if (event.type == "sql.failed") {
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
var query = event.args[0]
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"sql failed\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode class=\"pgsql\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "SQL: " + query.sql) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cspan class=\"error\"\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = JSON.stringify(query.error, null, 2)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cspan class=\"exec-time\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "(" + execTime(query.time) + ")") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
}
else
if (event.type == "sql.success") {
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
var query = event.args[0]
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"sql success\"\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode class=\"pgsql\"\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "SQL: " + query.sql) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cspan class=\"exec-time\"\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "(" + execTime(query.time) + ")") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
}
else
if (event.type == "connect.success") {
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
var opts = event.args[0]
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Connected to server ") ? "" : pug_interp));
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
if (opts) {
;pug_debug_line = 37;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode class=\"pgsql\"\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = opts.user + (opts.password ? ":<password>" : "") + "@" + opts.host + ":" + opts.port) ? "" : pug_interp));
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
if (opts.database) {
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "/" + opts.database) ? "" : pug_interp));
}
pug_html = pug_html + "\u003C\u002Fcode\u003E";
}
}
else
if (event.type == "connect.error") {
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
var opts = event.args[1]
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Failed connect to server ") ? "" : pug_interp));
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode class=\"pgsql\"\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = opts.user + (opts.password ? ":<password>" : "") + "@" + opts.host + ":" + opts.port) ? "" : pug_interp));
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
if (opts.database) {
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "/" + opts.database) ? "" : pug_interp));
}
pug_html = pug_html + "\u003C\u002Fcode\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cspan class=\"error\"\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = event.args[2].message || event.args[2]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
else
if (event.type == "exec.start") {
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "Executing\u003C\u002Fstrong\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"exec start\"\u003E";
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode\u003E";
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = event.args[0].command) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\u003C\u002Fdiv\u003E";
}
else
if (event.type == "exec.finish") {
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "Complete\u003C\u002Fstrong\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"exec finish\"\u003E";
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode\u003E";
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = event.args[0].command) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
;pug_debug_line = 60;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cspan class=\"exec-time\"\u003E";
;pug_debug_line = 60;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "(" + execTime(event.args[0].time) + ")") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
}
else {
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"event\"\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "~") ? "" : pug_interp));
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = event.type) ? "" : pug_interp));
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = " ") ? "" : pug_interp));
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = JSON.stringify(event.args, null, 2)) ? "" : pug_interp)) + "\n        \u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fli\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var event = $$obj[pug_index0];
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
if (event.type == "sql.start" && event.args[0].state != 'running') {
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
// do nothing
}
else {
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n    \u003Cli\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n      \u003Ctime\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = timeFormat(new Date(event.time))) ? "" : pug_interp)) + "\u003C\u002Ftime\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"event-info\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
if (event.type == "sql.start" && event.args[0].state == 'running') {
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
var query = event.args[0]
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "Running\u003C\u002Fstrong\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"sql running\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode class=\"pgsql\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "SQL: " + query.sql) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\u003C\u002Fdiv\u003E";
}
else
if (event.type == "sql.failed") {
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
var query = event.args[0]
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"sql failed\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode class=\"pgsql\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "SQL: " + query.sql) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cspan class=\"error\"\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = JSON.stringify(query.error, null, 2)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cspan class=\"exec-time\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "(" + execTime(query.time) + ")") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
}
else
if (event.type == "sql.success") {
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
var query = event.args[0]
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"sql success\"\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode class=\"pgsql\"\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "SQL: " + query.sql) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cspan class=\"exec-time\"\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "(" + execTime(query.time) + ")") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
}
else
if (event.type == "connect.success") {
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
var opts = event.args[0]
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Connected to server ") ? "" : pug_interp));
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
if (opts) {
;pug_debug_line = 37;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode class=\"pgsql\"\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = opts.user + (opts.password ? ":<password>" : "") + "@" + opts.host + ":" + opts.port) ? "" : pug_interp));
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
if (opts.database) {
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "/" + opts.database) ? "" : pug_interp));
}
pug_html = pug_html + "\u003C\u002Fcode\u003E";
}
}
else
if (event.type == "connect.error") {
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
var opts = event.args[1]
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Failed connect to server ") ? "" : pug_interp));
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode class=\"pgsql\"\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = opts.user + (opts.password ? ":<password>" : "") + "@" + opts.host + ":" + opts.port) ? "" : pug_interp));
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
if (opts.database) {
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "/" + opts.database) ? "" : pug_interp));
}
pug_html = pug_html + "\u003C\u002Fcode\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cspan class=\"error\"\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = event.args[2].message || event.args[2]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
else
if (event.type == "exec.start") {
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "Executing\u003C\u002Fstrong\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"exec start\"\u003E";
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode\u003E";
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = event.args[0].command) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\u003C\u002Fdiv\u003E";
}
else
if (event.type == "exec.finish") {
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "Complete\u003C\u002Fstrong\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"exec finish\"\u003E";
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Ccode\u003E";
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = event.args[0].command) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
;pug_debug_line = 60;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\u003Cspan class=\"exec-time\"\u003E";
;pug_debug_line = 60;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "(" + execTime(event.args[0].time) + ")") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
}
else {
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"event\"\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "~") ? "" : pug_interp));
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = event.type) ? "" : pug_interp));
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = " ") ? "" : pug_interp));
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fhistory.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = JSON.stringify(event.args, null, 2)) ? "" : pug_interp)) + "\n        \u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fli\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\n  \u003C\u002Ful\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "Date" in locals_for_with ?
        locals_for_with.Date :
        typeof Date !== 'undefined' ? Date : undefined, "JSON" in locals_for_with ?
        locals_for_with.JSON :
        typeof JSON !== 'undefined' ? JSON : undefined, "events" in locals_for_with ?
        locals_for_with.events :
        typeof events !== 'undefined' ? events : undefined, "execTime" in locals_for_with ?
        locals_for_with.execTime :
        typeof execTime !== 'undefined' ? execTime : undefined, "timeFormat" in locals_for_with ?
        locals_for_with.timeFormat :
        typeof timeFormat !== 'undefined' ? timeFormat : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["history"].content = ".history-window\n  header\n    button.native-look.reload-btn Reload\n    button.native-look.clear-btn Clear\n    button.native-look.cancel.close-history-btn(style=\"float: right\") Close\n  ul\n    each event in events\n      if event.type == \"sql.start\" && event.args[0].state != 'running'\n        - // do nothing\n      else\n        li\n          time= timeFormat(new Date(event.time))\n          .event-info\n            if event.type == \"sql.start\" && event.args[0].state == 'running'\n              - var query = event.args[0]\n              strong Running\n              .sql.running\n                code.pgsql= \"SQL: \" + query.sql\n\n            else if event.type == \"sql.failed\"\n              - var query = event.args[0]\n              .sql.failed\n                code.pgsql= \"SQL: \" + query.sql\n                span.error= JSON.stringify(query.error, null, 2)\n                span.exec-time= \"(\" + execTime(query.time) + \")\"\n\n            else if event.type == \"sql.success\"\n              - var query = event.args[0]\n              .sql.success\n                code.pgsql= \"SQL: \" + query.sql\n                span.exec-time= \"(\" + execTime(query.time) + \")\"\n\n            else if event.type == \"connect.success\"\n              - var opts = event.args[0]\n              = \"Connected to server \"\n              if opts\n                code.pgsql\n                  = opts.user + (opts.password ? \":<password>\" : \"\") + \"@\" + opts.host + \":\" + opts.port\n                  if opts.database\n                    = \"/\" + opts.database\n\n            else if event.type == \"connect.error\"\n              - var opts = event.args[1]\n              = \"Failed connect to server \"\n              code.pgsql\n                = opts.user + (opts.password ? \":<password>\" : \"\") + \"@\" + opts.host + \":\" + opts.port\n                if opts.database\n                  = \"/\" + opts.database\n              span.error= event.args[2].message || event.args[2]\n\n            else if event.type == \"exec.start\"\n              strong Executing\n              .exec.start\n                code= event.args[0].command\n\n            else if event.type == \"exec.finish\"\n              strong Complete\n              .exec.finish\n                code= event.args[0].command\n                span.exec-time= \"(\" + execTime(event.args[0].time) + \")\"\n\n            else\n              .event\n                = \"~\"\n                = event.type\n                = \" \"\n                = JSON.stringify(event.args, null, 2)\n";
exports["info_tab"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade":".summary\n  p\n    = \"Type: \"\n    strong= relType\n  p\n    = \"Estimate rows count: \"\n    = recordsCount\n  if diskUsage\n    p\n      = `Total size on disk: ${formatBytes(diskUsage.total)} `\n      span.table-size-breakdown\n        = `(Table: ${formatBytes(diskUsage.table)}, Indexes: ${formatBytes(diskUsage.index)}, Toast: ${formatBytes(diskUsage.toast)})`\n\n  if summaryError\n    code.result\n      strong= \"Error happen while getting table summary\\n\"\n      = summaryError\n\nh4 Source SQL\n\nif source\n  code.result.pgsql= source\nelse\n  code.result Loading...\n\nif dumpError\n  code.result\n    strong= \"Error happen while running pg_dump:\\n\"\n    = dumpError\n"};
;
    var locals_for_with = (locals || {});
    
    (function (diskUsage, dumpError, formatBytes, recordsCount, relType, source, summaryError) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"summary\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Type: ") ? "" : pug_interp));
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = relType) ? "" : pug_interp)) + "\u003C\u002Fstrong\u003E\n  \u003C\u002Fp\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Estimate rows count: ") ? "" : pug_interp));
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = recordsCount) ? "" : pug_interp)) + "\n  \u003C\u002Fp\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
if (diskUsage) {
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = `Total size on disk: ${formatBytes(diskUsage.total)} `) ? "" : pug_interp));
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"table-size-breakdown\"\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = `(Table: ${formatBytes(diskUsage.table)}, Indexes: ${formatBytes(diskUsage.index)}, Toast: ${formatBytes(diskUsage.toast)})`) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\n  \u003C\u002Fp\u003E";
}
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
if (summaryError) {
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\u003Ccode class=\"result\"\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Error happen while getting table summary\n") ? "" : pug_interp)) + "\u003C\u002Fstrong\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = summaryError) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
}
pug_html = pug_html + "\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\n\u003Ch4\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "Source SQL\u003C\u002Fh4\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
if (source) {
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\u003Ccode class=\"result pgsql\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = source) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
}
else {
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\u003Ccode class=\"result\"\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "Loading...\u003C\u002Fcode\u003E";
}
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
if (dumpError) {
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\u003Ccode class=\"result\"\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Error happen while running pg_dump:\n") ? "" : pug_interp)) + "\u003C\u002Fstrong\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Finfo_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = dumpError) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
}
    }.call(this, "diskUsage" in locals_for_with ?
        locals_for_with.diskUsage :
        typeof diskUsage !== 'undefined' ? diskUsage : undefined, "dumpError" in locals_for_with ?
        locals_for_with.dumpError :
        typeof dumpError !== 'undefined' ? dumpError : undefined, "formatBytes" in locals_for_with ?
        locals_for_with.formatBytes :
        typeof formatBytes !== 'undefined' ? formatBytes : undefined, "recordsCount" in locals_for_with ?
        locals_for_with.recordsCount :
        typeof recordsCount !== 'undefined' ? recordsCount : undefined, "relType" in locals_for_with ?
        locals_for_with.relType :
        typeof relType !== 'undefined' ? relType : undefined, "source" in locals_for_with ?
        locals_for_with.source :
        typeof source !== 'undefined' ? source : undefined, "summaryError" in locals_for_with ?
        locals_for_with.summaryError :
        typeof summaryError !== 'undefined' ? summaryError : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["info_tab"].content = ".summary\n  p\n    = \"Type: \"\n    strong= relType\n  p\n    = \"Estimate rows count: \"\n    = recordsCount\n  if diskUsage\n    p\n      = `Total size on disk: ${formatBytes(diskUsage.total)} `\n      span.table-size-breakdown\n        = `(Table: ${formatBytes(diskUsage.table)}, Indexes: ${formatBytes(diskUsage.index)}, Toast: ${formatBytes(diskUsage.toast)})`\n\n  if summaryError\n    code.result\n      strong= \"Error happen while getting table summary\\n\"\n      = summaryError\n\nh4 Source SQL\n\nif source\n  code.result.pgsql= source\nelse\n  code.result Loading...\n\nif dumpError\n  code.result\n    strong= \"Error happen while running pg_dump:\\n\"\n    = dumpError\n";
exports["login_screen"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade":".login-screen\n  aside.sidebar(aria-label=\"Saved connections\")\n    h4 Saved connections\n    ul.connections(role=\"listbox\", aria-label=\"Saved connections\")\n    .sidebar-footer\n      button.add-connection.native-look(type=\"button\", exec=\"addNewConnection\")\n        svg.add-icon(width=\"12\", height=\"12\", viewBox=\"0 0 12 12\", fill=\"none\", aria-hidden=\"true\")\n          path(d=\"M6 1.75v8.5M1.75 6h8.5\", stroke=\"currentColor\", stroke-width=\"1.6\", stroke-linecap=\"round\")\n        span New Connection\n\n  main.main-window\n    .middle-window(active-part=\"standard\")\n      .header-tabs(role=\"tablist\", aria-label=\"Connection mode\")\n        != link_to(\"Standard\", '#', {exec: 'showStandardPane', class: 'login-with-password selected', role: 'tab', 'aria-selected': 'true', 'aria-controls': 'login-standard-form'})\n        != link_to(\"Connect URL\", '#', {exec: 'showUrlPane', class: 'enter-postgres-url', role: 'tab', 'aria-selected': 'false', 'aria-controls': 'login-url-form'})\n\n      form#login-standard-form.middle-window-content.standard(role=\"tabpanel\", aria-label=\"Standard connection\", autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\", autocomplete=\"off\")\n        p\n          label(for=\"login_name\") Name\n          input#login_name(name='connection_name', type='text', value='', placeholder='e.g. Local Dev, Staging', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n        p.host-port-row\n          label(for=\"login_host\") Host\n          span.host-port-fields\n            input#login_host(name='host', type='text', value='localhost', placeholder='localhost', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n            label.inline-port-label(for=\"login_port\") Port\n            input#login_port(name='port', type='text', value='5432', placeholder='5432', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n        p\n          label(for=\"login_username\") Username\n          input#login_username(name='user', type='text', value='', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n        p\n          label(for=\"login_password\") Password\n          input#login_password(name='password', type='password', value='', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n\n        p\n          label(for=\"login_database\") Database\n          input#login_database(name='database', type='text', value='', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n\n        .extra-login-fields\n          p.form-row-offset.ssh-toggle-row\n            span.extra-fields-toggle\n              != link_to(\"Connect via SSH Tunnel\", '#', {exec: 'showExtraLogingFields', class: 'open-extra-fields'})\n              != link_to(\"Hide SSH Tunnel options\", '#', {exec: 'showExtraLogingFields', class: 'close-extra-fields'})\n          p.extra-field\n            label(for=\"login_query\") Start Query\n            span.field-with-help\n              input#login_query(name='sql_query', type='text', value='', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n              small.help-icon(tabindex=\"0\", role=\"note\", aria-label=\"Start Query help: This query will run every time you connect to database. Example: SET timezone = '+02'\", data-tooltip=\"This query will run every time you connect to database.\\nExample:\\nSET timezone = '+02'\") ?\n          p.extra-field\n            label(for=\"ssh_host\") SSH Host\n            input#ssh_host(name='ssh_host', type='text', value='', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n          p.extra-field\n            label(for=\"ssh_port\") SSH Port\n            input#ssh_port(name='ssh_port', type='text', value='', placeholder='22', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n          p.extra-field\n            label(for=\"ssh_user\") SSH User\n            input#ssh_user(name='ssh_user', type='text', value='', placeholder=`${process.env.USER || ''}`, autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n          p.extra-field\n            label(for=\"ssh_pass\") SSH Password\n            input#ssh_pass(name='ssh_pass', type='password', value='', placeholder=`***`, autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n          p.extra-field\n            label(for=\"ssh_key\") SSH Key\n            input#ssh_key(name='ssh_key', type='text', value='', placeholder='key.pem', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n\n        p.form-row-offset.checkbox-row\n          label.checkbox-label\n            input(name='auto_connect', type='checkbox', value='1')\n            = \"Connect on start\"\n\n        p.form-row-offset.checkbox-row\n          label.checkbox-label\n            input(name='read_only', type='checkbox', value='1')\n            = \"Read-only mode\"\n\n        input(name=\"query\", type=\"hidden\")\n\n        .buttons\n          .buttons-left\n            button.native-look(type=\"button\", exec=\"std_testConnection\") Test Connection\n          .buttons-right\n            button.native-look(type=\"button\", exec=\"std_saveAndConnect\") Save & Connect\n            input.native-look.primary-action(type=\"submit\", value=\"Connect\")\n\n      form#login-url-form.middle-window-content.postgres-url(role=\"tabpanel\", aria-label=\"Connect URL\", autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\", autocomplete=\"off\")\n        .stacked-field\n          label.stacked-label(for=\"login_url_name\") Name\n          input#login_url_name(name='connection_name', type='text', value='', placeholder='e.g. Supabase Prod, Neon Dev', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n        .url-field\n          .url-label-row\n            label.stacked-label.url-label(for=\"login_connect_url\") Connection URL\n            .ssh-tunnel-info\n              = \"SSH Tunnel\"\n              small.help-icon(tabindex=\"0\", role=\"note\", aria-label=\"SSH Tunnel URL parameters example: postgres:\u002F\u002Fremote.com?ssh_host=remote.com&ssh_user=optional&ssh_pass=optional&ssh_port=optional&ssh_key=optional\", data-tooltip=\"Example:\\n postgres:\u002F\u002Fremote.com? ssh_host=remote.com &ssh_user=optional &ssh_pass=optional &ssh_port=optional &ssh_key=optional\") ?\n          textarea#login_connect_url.connection-url(name='connect_url' placeholder=`postgres:\u002F\u002F${process.env.USER || 'user'}@localhost\u002F${process.env.USER || 'dbname'}` autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\")\n            = `postgres:\u002F\u002F${process.env.USER || 'user'}@localhost\u002F${process.env.USER || 'dbname'}`\n\n        p.checkbox-row\n          label.checkbox-label\n            input(name='auto_connect', type='checkbox', value='1')\n            = \"Connect on start\"\n\n        p.checkbox-row\n          label.checkbox-label\n            input(name='read_only', type='checkbox', value='1')\n            = \"Read-only mode\"\n\n        .buttons\n          .buttons-left\n            button.native-look(type=\"button\", exec=\"url_testConnection\") Test Connection\n          .buttons-right\n            button.native-look(type=\"button\", exec=\"url_saveAndConnect\") Save & Connect\n            input.native-look.primary-action(type=\"submit\", value=\"Connect\")\n"};
;
    var locals_for_with = (locals || {});
    
    (function (link_to, process) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"login-screen\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n  \u003Caside class=\"sidebar\" aria-label=\"Saved connections\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n    \u003Ch4\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Saved connections\u003C\u002Fh4\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n    \u003Cul class=\"connections\" role=\"listbox\" aria-label=\"Saved connections\"\u003E\u003C\u002Ful\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"sidebar-footer\"\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n      \u003Cbutton class=\"add-connection native-look\" type=\"button\" exec=\"addNewConnection\"\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Csvg class=\"add-icon\" width=\"12\" height=\"12\" viewBox=\"0 0 12 12\" fill=\"none\" aria-hidden=\"true\"\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cpath d=\"M6 1.75v8.5M1.75 6h8.5\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"\u003E\u003C\u002Fpath\u003E\n        \u003C\u002Fsvg\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "New Connection\u003C\u002Fspan\u003E\n      \u003C\u002Fbutton\u003E\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Faside\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n  \u003Cmain class=\"main-window\"\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"middle-window\" active-part=\"standard\"\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"header-tabs\" role=\"tablist\" aria-label=\"Connection mode\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + (null == (pug_interp = link_to("Standard", '#', {exec: 'showStandardPane', class: 'login-with-password selected', role: 'tab', 'aria-selected': 'true', 'aria-controls': 'login-standard-form'})) ? "" : pug_interp);
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + (null == (pug_interp = link_to("Connect URL", '#', {exec: 'showUrlPane', class: 'enter-postgres-url', role: 'tab', 'aria-selected': 'false', 'aria-controls': 'login-url-form'})) ? "" : pug_interp) + "\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n      \u003Cform class=\"middle-window-content standard\" id=\"login-standard-form\" role=\"tabpanel\" aria-label=\"Standard connection\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\" autocomplete=\"off\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cp\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Clabel for=\"login_name\"\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Name\u003C\u002Flabel\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cinput id=\"login_name\" name=\"connection_name\" type=\"text\" value=\"\" placeholder=\"e.g. Local Dev, Staging\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E\n        \u003C\u002Fp\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cp class=\"host-port-row\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Clabel for=\"login_host\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Host\u003C\u002Flabel\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\u003Cspan class=\"host-port-fields\"\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput id=\"login_host\" name=\"host\" type=\"text\" value=\"localhost\" placeholder=\"localhost\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Clabel class=\"inline-port-label\" for=\"login_port\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Port\u003C\u002Flabel\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput id=\"login_port\" name=\"port\" type=\"text\" value=\"5432\" placeholder=\"5432\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E\u003C\u002Fspan\u003E\n        \u003C\u002Fp\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cp\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Clabel for=\"login_username\"\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Username\u003C\u002Flabel\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cinput id=\"login_username\" name=\"user\" type=\"text\" value=\"\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E\n        \u003C\u002Fp\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cp\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Clabel for=\"login_password\"\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Password\u003C\u002Flabel\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cinput id=\"login_password\" name=\"password\" type=\"password\" value=\"\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E\n        \u003C\u002Fp\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cp\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Clabel for=\"login_database\"\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Database\u003C\u002Flabel\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cinput id=\"login_database\" name=\"database\" type=\"text\" value=\"\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E\n        \u003C\u002Fp\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"extra-login-fields\"\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cp class=\"form-row-offset ssh-toggle-row\"\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\u003Cspan class=\"extra-fields-toggle\"\u003E";
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + (null == (pug_interp = link_to("Connect via SSH Tunnel", '#', {exec: 'showExtraLogingFields', class: 'open-extra-fields'})) ? "" : pug_interp);
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + (null == (pug_interp = link_to("Hide SSH Tunnel options", '#', {exec: 'showExtraLogingFields', class: 'close-extra-fields'})) ? "" : pug_interp) + "\u003C\u002Fspan\u003E\u003C\u002Fp\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cp class=\"extra-field\"\u003E";
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Clabel for=\"login_query\"\u003E";
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Start Query\u003C\u002Flabel\u003E";
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\u003Cspan class=\"field-with-help\"\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n              \u003Cinput id=\"login_query\" name=\"sql_query\" type=\"text\" value=\"\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\u003Csmall class=\"help-icon\" tabindex=\"0\" role=\"note\" aria-label=\"Start Query help: This query will run every time you connect to database. Example: SET timezone = '+02'\" data-tooltip=\"This query will run every time you connect to database.\nExample:\nSET timezone = '+02'\"\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "?\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\n          \u003C\u002Fp\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cp class=\"extra-field\"\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Clabel for=\"ssh_host\"\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "SSH Host\u003C\u002Flabel\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput id=\"ssh_host\" name=\"ssh_host\" type=\"text\" value=\"\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E\n          \u003C\u002Fp\u003E";
;pug_debug_line = 51;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cp class=\"extra-field\"\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Clabel for=\"ssh_port\"\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "SSH Port\u003C\u002Flabel\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput id=\"ssh_port\" name=\"ssh_port\" type=\"text\" value=\"\" placeholder=\"22\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E\n          \u003C\u002Fp\u003E";
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cp class=\"extra-field\"\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Clabel for=\"ssh_user\"\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "SSH User\u003C\u002Flabel\u003E";
;pug_debug_line = 56;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput" + (" id=\"ssh_user\" name=\"ssh_user\" type=\"text\" value=\"\""+pug.attr("placeholder", `${process.env.USER || ''}`, true, false)+" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"") + "\u002F\u003E\n          \u003C\u002Fp\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cp class=\"extra-field\"\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Clabel for=\"ssh_pass\"\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "SSH Password\u003C\u002Flabel\u003E";
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput id=\"ssh_pass\" name=\"ssh_pass\" type=\"password\" value=\"\" placeholder=\"***\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E\n          \u003C\u002Fp\u003E";
;pug_debug_line = 60;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cp class=\"extra-field\"\u003E";
;pug_debug_line = 61;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Clabel for=\"ssh_key\"\u003E";
;pug_debug_line = 61;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "SSH Key\u003C\u002Flabel\u003E";
;pug_debug_line = 62;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput id=\"ssh_key\" name=\"ssh_key\" type=\"text\" value=\"\" placeholder=\"key.pem\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E\n          \u003C\u002Fp\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cp class=\"form-row-offset checkbox-row\"\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Clabel class=\"checkbox-label\"\u003E";
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput name=\"auto_connect\" type=\"checkbox\" value=\"1\"\u002F\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Connect on start") ? "" : pug_interp)) + "\n          \u003C\u002Flabel\u003E\n        \u003C\u002Fp\u003E";
;pug_debug_line = 69;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cp class=\"form-row-offset checkbox-row\"\u003E";
;pug_debug_line = 70;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Clabel class=\"checkbox-label\"\u003E";
;pug_debug_line = 71;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput name=\"read_only\" type=\"checkbox\" value=\"1\"\u002F\u003E";
;pug_debug_line = 72;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Read-only mode") ? "" : pug_interp)) + "\n          \u003C\u002Flabel\u003E\n        \u003C\u002Fp\u003E";
;pug_debug_line = 74;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cinput name=\"query\" type=\"hidden\"\u002F\u003E";
;pug_debug_line = 76;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"buttons\"\u003E";
;pug_debug_line = 77;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"buttons-left\"\u003E";
;pug_debug_line = 78;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"native-look\" type=\"button\" exec=\"std_testConnection\"\u003E";
;pug_debug_line = 78;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Test Connection\u003C\u002Fbutton\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 79;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"buttons-right\"\u003E";
;pug_debug_line = 80;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"native-look\" type=\"button\" exec=\"std_saveAndConnect\"\u003E";
;pug_debug_line = 80;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Save & Connect\u003C\u002Fbutton\u003E";
;pug_debug_line = 81;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput class=\"native-look primary-action\" type=\"submit\" value=\"Connect\"\u002F\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fform\u003E";
;pug_debug_line = 83;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n      \u003Cform class=\"middle-window-content postgres-url\" id=\"login-url-form\" role=\"tabpanel\" aria-label=\"Connect URL\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\" autocomplete=\"off\"\u003E";
;pug_debug_line = 84;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"stacked-field\"\u003E";
;pug_debug_line = 85;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Clabel class=\"stacked-label\" for=\"login_url_name\"\u003E";
;pug_debug_line = 85;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Name\u003C\u002Flabel\u003E";
;pug_debug_line = 86;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cinput id=\"login_url_name\" name=\"connection_name\" type=\"text\" value=\"\" placeholder=\"e.g. Supabase Prod, Neon Dev\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"\u002F\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 87;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"url-field\"\u003E";
;pug_debug_line = 88;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"url-label-row\"\u003E";
;pug_debug_line = 89;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Clabel class=\"stacked-label url-label\" for=\"login_connect_url\"\u003E";
;pug_debug_line = 89;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Connection URL\u003C\u002Flabel\u003E";
;pug_debug_line = 90;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"ssh-tunnel-info\"\u003E";
;pug_debug_line = 91;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "SSH Tunnel") ? "" : pug_interp));
;pug_debug_line = 92;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\u003Csmall class=\"help-icon\" tabindex=\"0\" role=\"note\" aria-label=\"SSH Tunnel URL parameters example: postgres:\u002F\u002Fremote.com?ssh_host=remote.com&amp;ssh_user=optional&amp;ssh_pass=optional&amp;ssh_port=optional&amp;ssh_key=optional\" data-tooltip=\"Example:\n postgres:\u002F\u002Fremote.com? ssh_host=remote.com &amp;ssh_user=optional &amp;ssh_pass=optional &amp;ssh_port=optional &amp;ssh_key=optional\"\u003E";
;pug_debug_line = 92;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "?\u003C\u002Fsmall\u003E\n            \u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 93;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Ctextarea" + (" class=\"connection-url\""+" id=\"login_connect_url\" name=\"connect_url\""+pug.attr("placeholder", `postgres://${process.env.USER || 'user'}@localhost/${process.env.USER || 'dbname'}`, true, false)+" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"") + "\u003E";
;pug_debug_line = 94;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = `postgres://${process.env.USER || 'user'}@localhost/${process.env.USER || 'dbname'}`) ? "" : pug_interp)) + "\u003C\u002Ftextarea\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 96;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cp class=\"checkbox-row\"\u003E";
;pug_debug_line = 97;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Clabel class=\"checkbox-label\"\u003E";
;pug_debug_line = 98;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput name=\"auto_connect\" type=\"checkbox\" value=\"1\"\u002F\u003E";
;pug_debug_line = 99;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Connect on start") ? "" : pug_interp)) + "\n          \u003C\u002Flabel\u003E\n        \u003C\u002Fp\u003E";
;pug_debug_line = 101;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cp class=\"checkbox-row\"\u003E";
;pug_debug_line = 102;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Clabel class=\"checkbox-label\"\u003E";
;pug_debug_line = 103;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput name=\"read_only\" type=\"checkbox\" value=\"1\"\u002F\u003E";
;pug_debug_line = 104;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Read-only mode") ? "" : pug_interp)) + "\n          \u003C\u002Flabel\u003E\n        \u003C\u002Fp\u003E";
;pug_debug_line = 106;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"buttons\"\u003E";
;pug_debug_line = 107;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"buttons-left\"\u003E";
;pug_debug_line = 108;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"native-look\" type=\"button\" exec=\"url_testConnection\"\u003E";
;pug_debug_line = 108;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Test Connection\u003C\u002Fbutton\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 109;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"buttons-right\"\u003E";
;pug_debug_line = 110;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"native-look\" type=\"button\" exec=\"url_saveAndConnect\"\u003E";
;pug_debug_line = 110;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "Save & Connect\u003C\u002Fbutton\u003E";
;pug_debug_line = 111;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Flogin_screen.jade";
pug_html = pug_html + "\n            \u003Cinput class=\"native-look primary-action\" type=\"submit\" value=\"Connect\"\u002F\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fform\u003E\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Fmain\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "link_to" in locals_for_with ?
        locals_for_with.link_to :
        typeof link_to !== 'undefined' ? link_to : undefined, "process" in locals_for_with ?
        locals_for_with.process :
        typeof process !== 'undefined' ? process : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["login_screen"].content = ".login-screen\n  aside.sidebar(aria-label=\"Saved connections\")\n    h4 Saved connections\n    ul.connections(role=\"listbox\", aria-label=\"Saved connections\")\n    .sidebar-footer\n      button.add-connection.native-look(type=\"button\", exec=\"addNewConnection\")\n        svg.add-icon(width=\"12\", height=\"12\", viewBox=\"0 0 12 12\", fill=\"none\", aria-hidden=\"true\")\n          path(d=\"M6 1.75v8.5M1.75 6h8.5\", stroke=\"currentColor\", stroke-width=\"1.6\", stroke-linecap=\"round\")\n        span New Connection\n\n  main.main-window\n    .middle-window(active-part=\"standard\")\n      .header-tabs(role=\"tablist\", aria-label=\"Connection mode\")\n        != link_to(\"Standard\", '#', {exec: 'showStandardPane', class: 'login-with-password selected', role: 'tab', 'aria-selected': 'true', 'aria-controls': 'login-standard-form'})\n        != link_to(\"Connect URL\", '#', {exec: 'showUrlPane', class: 'enter-postgres-url', role: 'tab', 'aria-selected': 'false', 'aria-controls': 'login-url-form'})\n\n      form#login-standard-form.middle-window-content.standard(role=\"tabpanel\", aria-label=\"Standard connection\", autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\", autocomplete=\"off\")\n        p\n          label(for=\"login_name\") Name\n          input#login_name(name='connection_name', type='text', value='', placeholder='e.g. Local Dev, Staging', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n        p.host-port-row\n          label(for=\"login_host\") Host\n          span.host-port-fields\n            input#login_host(name='host', type='text', value='localhost', placeholder='localhost', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n            label.inline-port-label(for=\"login_port\") Port\n            input#login_port(name='port', type='text', value='5432', placeholder='5432', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n        p\n          label(for=\"login_username\") Username\n          input#login_username(name='user', type='text', value='', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n        p\n          label(for=\"login_password\") Password\n          input#login_password(name='password', type='password', value='', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n\n        p\n          label(for=\"login_database\") Database\n          input#login_database(name='database', type='text', value='', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n\n        .extra-login-fields\n          p.form-row-offset.ssh-toggle-row\n            span.extra-fields-toggle\n              != link_to(\"Connect via SSH Tunnel\", '#', {exec: 'showExtraLogingFields', class: 'open-extra-fields'})\n              != link_to(\"Hide SSH Tunnel options\", '#', {exec: 'showExtraLogingFields', class: 'close-extra-fields'})\n          p.extra-field\n            label(for=\"login_query\") Start Query\n            span.field-with-help\n              input#login_query(name='sql_query', type='text', value='', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n              small.help-icon(tabindex=\"0\", role=\"note\", aria-label=\"Start Query help: This query will run every time you connect to database. Example: SET timezone = '+02'\", data-tooltip=\"This query will run every time you connect to database.\\nExample:\\nSET timezone = '+02'\") ?\n          p.extra-field\n            label(for=\"ssh_host\") SSH Host\n            input#ssh_host(name='ssh_host', type='text', value='', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n          p.extra-field\n            label(for=\"ssh_port\") SSH Port\n            input#ssh_port(name='ssh_port', type='text', value='', placeholder='22', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n          p.extra-field\n            label(for=\"ssh_user\") SSH User\n            input#ssh_user(name='ssh_user', type='text', value='', placeholder=`${process.env.USER || ''}`, autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n          p.extra-field\n            label(for=\"ssh_pass\") SSH Password\n            input#ssh_pass(name='ssh_pass', type='password', value='', placeholder=`***`, autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n          p.extra-field\n            label(for=\"ssh_key\") SSH Key\n            input#ssh_key(name='ssh_key', type='text', value='', placeholder='key.pem', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n\n        p.form-row-offset.checkbox-row\n          label.checkbox-label\n            input(name='auto_connect', type='checkbox', value='1')\n            = \"Connect on start\"\n\n        p.form-row-offset.checkbox-row\n          label.checkbox-label\n            input(name='read_only', type='checkbox', value='1')\n            = \"Read-only mode\"\n\n        input(name=\"query\", type=\"hidden\")\n\n        .buttons\n          .buttons-left\n            button.native-look(type=\"button\", exec=\"std_testConnection\") Test Connection\n          .buttons-right\n            button.native-look(type=\"button\", exec=\"std_saveAndConnect\") Save & Connect\n            input.native-look.primary-action(type=\"submit\", value=\"Connect\")\n\n      form#login-url-form.middle-window-content.postgres-url(role=\"tabpanel\", aria-label=\"Connect URL\", autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\", autocomplete=\"off\")\n        .stacked-field\n          label.stacked-label(for=\"login_url_name\") Name\n          input#login_url_name(name='connection_name', type='text', value='', placeholder='e.g. Supabase Prod, Neon Dev', autocapitalize=\"none\", autocorrect=\"off\", spellcheck=\"false\")\n        .url-field\n          .url-label-row\n            label.stacked-label.url-label(for=\"login_connect_url\") Connection URL\n            .ssh-tunnel-info\n              = \"SSH Tunnel\"\n              small.help-icon(tabindex=\"0\", role=\"note\", aria-label=\"SSH Tunnel URL parameters example: postgres://remote.com?ssh_host=remote.com&ssh_user=optional&ssh_pass=optional&ssh_port=optional&ssh_key=optional\", data-tooltip=\"Example:\\n postgres://remote.com? ssh_host=remote.com &ssh_user=optional &ssh_pass=optional &ssh_port=optional &ssh_key=optional\") ?\n          textarea#login_connect_url.connection-url(name='connect_url' placeholder=`postgres://${process.env.USER || 'user'}@localhost/${process.env.USER || 'dbname'}` autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\")\n            = `postgres://${process.env.USER || 'user'}@localhost/${process.env.USER || 'dbname'}`\n\n        p.checkbox-row\n          label.checkbox-label\n            input(name='auto_connect', type='checkbox', value='1')\n            = \"Connect on start\"\n\n        p.checkbox-row\n          label.checkbox-label\n            input(name='read_only', type='checkbox', value='1')\n            = \"Read-only mode\"\n\n        .buttons\n          .buttons-left\n            button.native-look(type=\"button\", exec=\"url_testConnection\") Test Connection\n          .buttons-right\n            button.native-look(type=\"button\", exec=\"url_saveAndConnect\") Save & Connect\n            input.native-look.primary-action(type=\"submit\", value=\"Connect\")\n";
exports["main"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade":".main-screen\n  .sidebar\n    .databases\n      label\n        = \"Select database \"\n        span.read-only-indicator(title=\"Read-only mode active: modifications are blocked\") (read-only)\n      span.connection-lost\n      select\n        option Select database...\n    .tables-filter\n      span.funnel-icon\n      input.filter-tables(placeholder=\"Filter Tables\")\n      span.clear-filter(title=\"Clear Filter\")\n    .tables.without-system-tables\n      ul\n      .show-system-tables\n        label\n          input(type=\"checkbox\")\n          = \"Show Schemas\"\n\n    ul.extras\n      li.add-table\n        a.addTable!= icon('add-table', 'Add Table')\n      li.reload\n        a.reloadStructure!= icon('reload', 'Reload Tables')\n      li.users(tab='users')!= icon('users', 'Users')\n      li.extensions(tab='extensions')!= icon('extensions', \"Postgres Extensions\")\n      li.procedures(tab='procedures')!= icon('procedures', \"Procedures\")\n    .resize-handler\n  .main\n    .window-tabs\n      .window-tab.tab.structure(tab='structure') Structure\n      .window-tab.tab.content(tab='content') Content\n      .window-tab.tab.info(tab='info') Info\n      .window-tab.tab.query(tab='query') Query\n      .window-tab.tab.monitoring(tab='monitoring') Monitoring\n      \u002F\u002F.tab.triggers(tab='triggers') Triggers\n    .clearfix\n\n    .window-content.structure\n    .window-content.content\n    .window-content.info\n    .window-content.query\n    .window-content.triggers\n    .window-content.users\n    .window-content.extensions\n    .window-content.procedures\n    .window-content.monitoring"};
;
    var locals_for_with = (locals || {});
    
    (function (icon) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"main-screen\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"sidebar\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"databases\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Clabel\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Select database ") ? "" : pug_interp));
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\u003Cspan class=\"read-only-indicator\" title=\"Read-only mode active: modifications are blocked\"\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "(read-only)\u003C\u002Fspan\u003E\n      \u003C\u002Flabel\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\u003Cspan class=\"connection-lost\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cselect\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n        \u003Coption\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "Select database...\u003C\u002Foption\u003E\n      \u003C\u002Fselect\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"tables-filter\"\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\u003Cspan class=\"funnel-icon\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cinput class=\"filter-tables\" placeholder=\"Filter Tables\"\u002F\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\u003Cspan class=\"clear-filter\" title=\"Clear Filter\"\u003E\u003C\u002Fspan\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"tables without-system-tables\"\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cul\u003E\u003C\u002Ful\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"show-system-tables\"\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n        \u003Clabel\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n          \u003Cinput type=\"checkbox\"\u002F\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Show Schemas") ? "" : pug_interp)) + "\n        \u003C\u002Flabel\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cul class=\"extras\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cli class=\"add-table\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\u003Ca class=\"addTable\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + (null == (pug_interp = icon('add-table', 'Add Table')) ? "" : pug_interp) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cli class=\"reload\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\u003Ca class=\"reloadStructure\"\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + (null == (pug_interp = icon('reload', 'Reload Tables')) ? "" : pug_interp) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cli class=\"users\" tab=\"users\"\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + (null == (pug_interp = icon('users', 'Users')) ? "" : pug_interp) + "\u003C\u002Fli\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cli class=\"extensions\" tab=\"extensions\"\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + (null == (pug_interp = icon('extensions', "Postgres Extensions")) ? "" : pug_interp) + "\u003C\u002Fli\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cli class=\"procedures\" tab=\"procedures\"\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + (null == (pug_interp = icon('procedures', "Procedures")) ? "" : pug_interp) + "\u003C\u002Fli\u003E\n    \u003C\u002Ful\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"resize-handler\"\u003E\u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"main\"\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"window-tabs\"\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"window-tab tab structure\" tab=\"structure\"\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "Structure\u003C\u002Fdiv\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"window-tab tab content\" tab=\"content\"\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "Content\u003C\u002Fdiv\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"window-tab tab info\" tab=\"info\"\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "Info\u003C\u002Fdiv\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"window-tab tab query\" tab=\"query\"\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "Query\u003C\u002Fdiv\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"window-tab tab monitoring\" tab=\"monitoring\"\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "Monitoring\u003C\u002Fdiv\u003E";
;pug_debug_line = 37;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n      \u003C!--.tab.triggers(tab='triggers') Triggers--\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"clearfix\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"window-content structure\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"window-content content\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"window-content info\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"window-content query\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"window-content triggers\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"window-content users\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"window-content extensions\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"window-content procedures\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmain.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"window-content monitoring\"\u003E\u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "icon" in locals_for_with ?
        locals_for_with.icon :
        typeof icon !== 'undefined' ? icon : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["main"].content = ".main-screen\n  .sidebar\n    .databases\n      label\n        = \"Select database \"\n        span.read-only-indicator(title=\"Read-only mode active: modifications are blocked\") (read-only)\n      span.connection-lost\n      select\n        option Select database...\n    .tables-filter\n      span.funnel-icon\n      input.filter-tables(placeholder=\"Filter Tables\")\n      span.clear-filter(title=\"Clear Filter\")\n    .tables.without-system-tables\n      ul\n      .show-system-tables\n        label\n          input(type=\"checkbox\")\n          = \"Show Schemas\"\n\n    ul.extras\n      li.add-table\n        a.addTable!= icon('add-table', 'Add Table')\n      li.reload\n        a.reloadStructure!= icon('reload', 'Reload Tables')\n      li.users(tab='users')!= icon('users', 'Users')\n      li.extensions(tab='extensions')!= icon('extensions', \"Postgres Extensions\")\n      li.procedures(tab='procedures')!= icon('procedures', \"Procedures\")\n    .resize-handler\n  .main\n    .window-tabs\n      .window-tab.tab.structure(tab='structure') Structure\n      .window-tab.tab.content(tab='content') Content\n      .window-tab.tab.info(tab='info') Info\n      .window-tab.tab.query(tab='query') Query\n      .window-tab.tab.monitoring(tab='monitoring') Monitoring\n      //.tab.triggers(tab='triggers') Triggers\n    .clearfix\n\n    .window-content.structure\n    .window-content.content\n    .window-content.info\n    .window-content.query\n    .window-content.triggers\n    .window-content.users\n    .window-content.extensions\n    .window-content.procedures\n    .window-content.monitoring";
exports["monitoring_tab"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade":"mixin refreshIcon(size)\n  svg.icon-refresh-svg(viewBox=\"0 0 16 16\", width=size, height=size, fill=\"currentColor\", aria-hidden=\"true\")\n    path(fill-rule=\"evenodd\", d=\"M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z\")\n    path(d=\"M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z\")\n\n.monitoring-view\n  .monitor-toolbar\n    .toolbar-left\n      span.monitor-subtitle Real-time performance & server diagnostics\n      .uptime-chip(style=\"display: none;\", title=\"PostgreSQL Server Uptime\")\n        span.uptime-dot\n        span.uptime-label Uptime:\n        strong.uptime-value -\n    .toolbar-right\n      button.btn-native.btn-toggle-live(class=isLive ? 'active' : '', title=isLive ? \"Pause Live Monitoring\" : \"Resume Live Monitoring\")\n        span.live-pulse-dot\n        span.live-status-text= isLive ? \"Live Monitoring (3s)\" : \"Monitoring Paused\"\n      button.btn-native.btn-global-refresh(title=\"Refresh All Sections\")\n        +refreshIcon(12)\n        span.btn-text Refresh All\n\n  .monitor-sections-container\n    \u002F\u002F -------------------------------------------------------------\n    \u002F\u002F SECTION 1: OVERVIEW & REAL-TIME ACTIVITY\n    \u002F\u002F -------------------------------------------------------------\n    .monitor-section(data-section=\"overview\", class=expandedSections.overview ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Server Overview & Real-Time Activity\n        span.section-badge.badge-realtime Real-time (3s)\n        span.section-summary-text= sectionSummaries.overview || \"Loading real-time overview...\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Overview\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .metric-cards-grid\n          .metric-card\n            .metric-title Total Connections\n            .metric-value.metric-conns-val - \u002F -\n            .metric-progress-track\n              .metric-progress-bar.metric-conns-bar(style=\"width: 0%\")\n            .metric-subtitle.metric-conns-sub Loading connections...\n          \n          .metric-card\n            .metric-title Buffer Cache Hit Ratio\n            .metric-value.metric-cache-val - %\n            .metric-subtitle.metric-cache-sub Analyzing buffer hit rate...\n          \n          .metric-card\n            .metric-title Throughput\n            .metric-value.metric-qps-val 0 tx\u002Fs\n            .metric-subtitle.metric-qps-sub Transactions commit\u002Frollback\n          \n          .metric-card\n            .metric-title Active Query Load\n            .metric-value.metric-load-val 0 ms\n            .metric-subtitle.metric-load-sub Cumulative active duration\n\n        .charts-grid\n          .chart-box\n            .chart-header\n              span.chart-title Throughput (Transactions \u002F Second)\n            .chart-container.chart-container-qps!= qpsChartSvg\n\n          .chart-box\n            .chart-header\n              span.chart-title Summed Active Query Latency (ms)\n            .chart-container.chart-container-latency!= latencyChartSvg\n\n        .invalid-indexes-banner(style=\"display: none;\")\n          .banner-left\n            span.banner-icon ⚠️\n            span.banner-text\n          button.btn-native.btn-native-small.btn-banner-jump Jump to Indexes &darr;\n\n    \u002F\u002F -------------------------------------------------------------\n    \u002F\u002F SECTION 2: ACTIVE & WAITING QUERIES\n    \u002F\u002F -------------------------------------------------------------\n    .monitor-section(data-section=\"queries\", class=expandedSections.queries ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Active & Waiting Queries\n        span.section-summary-text= sectionSummaries.queries || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Active Queries\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .lock-conflicts-banner(style=\"display: none;\")\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.active-queries-table\n              thead\n                tr\n                  th(style=\"width: 70px;\") PID\n                  th(style=\"width: 90px;\") User\n                  th(style=\"width: 140px;\") Client Name\n                  th(style=\"width: 130px;\") Client IP\n                  th(style=\"width: 80px;\") State\n                  th(style=\"width: 110px;\") Wait Event\n                  th(style=\"width: 85px;\") Duration\n                  th Query\n                  th(style=\"width: 150px;\") Actions\n              tbody\n                tr\n                  td(colspan=\"9\", class=\"text-muted text-center\", style=\"padding: 16px;\") No active queries loaded.\n\n    \u002F\u002F -------------------------------------------------------------\n    \u002F\u002F SECTION 2: STORAGE & INDEX MEMORY FIT\n    \u002F\u002F -------------------------------------------------------------\n    .monitor-section(data-section=\"storage\", class=expandedSections.storage ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Storage & Memory Buffer Fit\n        span.section-summary-text= sectionSummaries.storage || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Storage Stats\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .storage-buffer-gauge-card\n          .gauge-header\n            .gauge-header-info\n              .gauge-main-title Index Memory Cache Fit\n              .gauge-sub-title Active index footprint vs shared_buffers (L1) and OS page cache (L2)\n            .gauge-header-badge\n              span.storage-fit-badge.badge-fit-normal -\n\n          .gauge-bar-wrapper\n            .gauge-bar-info\n              .info-active\n                span.info-label Active Indexes: \n                strong.storage-gauge-active-val -\n                span.storage-gauge-unused-note.info-unused\n              .info-buffers\n                span.info-label shared_buffers: \n                strong.storage-gauge-buffers-val -\n                span.storage-gauge-pct.info-pct\n            .gauge-bar-track\n              .gauge-bar-fill.storage-gauge-fill(style=\"width: 0%\")\n            .gauge-bar-scale\n              span 0%\n              span 50%\n              span 100% (shared_buffers)\n              span &gt;100% (OS Page Cache)\n\n          .storage-metrics-chips\n            .storage-chip\n              span.chip-label Total DB Size\n              strong.chip-val.storage-db-size-val -\n            .storage-chip\n              span.chip-label Active Indexes\n              strong.chip-val.storage-active-index-size-val -\n            .storage-chip.chip-unused-indexes(style=\"display: none;\")\n              span.chip-label Unused Indexes\n              strong.chip-val.storage-unused-index-size-val -\n            .storage-chip\n              span.chip-label Total Indexes\n              strong.chip-val.storage-index-size-val -\n            .storage-chip\n              span.chip-label shared_buffers (L1)\n              strong.chip-val.storage-buffers-val -\n            .storage-chip\n              span.chip-label effective_cache_size (L2)\n              strong.chip-val.storage-cache-val -\n            .storage-chip\n              span.chip-label work_mem\n              strong.chip-val.storage-workmem-val -\n\n        .section-subhead Top 10 Tables by Disk & Index Footprint\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.top-tables-table\n              thead\n                tr\n                  th Table Name\n                  th(style=\"width: 90px;\") Live Rows\n                  th(style=\"width: 95px;\") Table Data\n                  th(style=\"width: 170px;\") Indexes\n                  th(style=\"width: 95px;\") Indexes Size\n                  th(style=\"width: 140px;\") Index Scans\n                  th(style=\"width: 95px;\") Total Size\n              tbody\n                tr\n                  td(colspan=\"7\", class=\"text-muted text-center\", style=\"padding: 14px;\") No storage details loaded.\n\n    \u002F\u002F -------------------------------------------------------------\n    \u002F\u002F SECTION 3: VACUUM & BLOAT HEALTH\n    \u002F\u002F -------------------------------------------------------------\n    .monitor-section(data-section=\"vacuum\", class=expandedSections.vacuum ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Vacuum & Table Bloat Health\n        span.section-summary-text= sectionSummaries.vacuum || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Vacuum Stats\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .vacuum-progress-block(style=\"display: none;\")\n\n        .section-subhead Tables with Dead Tuples & Autovacuum Schedule\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.table-bloat-table\n              thead\n                tr\n                  th Table Name\n                  th(style=\"width: 100px;\") Live Rows\n                  th(style=\"width: 100px;\") Dead Rows\n                  th(style=\"width: 85px;\") Dead %\n                  th(style=\"width: 120px;\") Last Autovacuum\n                  th(style=\"width: 90px;\") Auto Count\n                  th(style=\"width: 120px;\") Status\n                  th(style=\"width: 185px;\") Actions\n              tbody\n                tr\n                  td(colspan=\"8\", class=\"text-muted text-center\", style=\"padding: 14px;\") No vacuum statistics loaded.\n\n    \u002F\u002F -------------------------------------------------------------\n    \u002F\u002F SECTION 4: STREAMING REPLICATION & WAL\n    \u002F\u002F -------------------------------------------------------------\n    .monitor-section(data-section=\"replication\", class=expandedSections.replication ? 'expanded' : '', style=replicationData && replicationData.isConfigured ? '' : 'display: none;')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Streaming Replication & WAL Slots\n        span.section-summary-text= sectionSummaries.replication || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Replication Stats\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .section-subhead Standby Replicas & Sync Status\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.replication-nodes-table\n              thead\n                tr\n                  th Node \u002F Application\n                  th(style=\"width: 90px;\") Mode\n                  th(style=\"width: 100px;\") State\n                  th(style=\"width: 120px;\") Lag (Bytes)\n                  th Lag (Time)\n              tbody\n                tr\n                  td(colspan=\"5\", class=\"text-muted text-center\", style=\"padding: 14px;\") No replication details loaded.\n\n        .section-subhead Replication Slots & Disk Retention\n        .replication-slots-list\n          span.text-muted Checking replication slots...\n\n    \u002F\u002F -------------------------------------------------------------\n    \u002F\u002F SECTION 5: SLOW QUERIES INSIGHTS\n    \u002F\u002F -------------------------------------------------------------\n    .monitor-section(data-section=\"slow_queries\", class=expandedSections.slow_queries ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Top Slow Queries (pg_stat_statements)\n        span.section-summary-text= sectionSummaries.slow_queries || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Slow Queries\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .slow-queries-not-installed(style=\"display: none;\")\n          .mac-callout-box\n            strong Extension pg_stat_statements is not enabled.\n            p This PostgreSQL extension tracks cumulative execution statistics across all queries.\n            button.btn-native.btn-install-statements Enable Extension Now (CREATE EXTENSION)\n\n        .slow-queries-installed\n          .section-table-toolbar\n            .toolbar-stats-text Showing top queries ranked by average execution time\n            button.btn-native.btn-native-small.btn-refresh-slow-queries(title=\"Refresh Slow Queries\")\n              +refreshIcon(10)\n              span Refresh Slow Queries\n          .rescol-wrapper.with-borders\n            .rescol-content-wrapper\n              table.slow-queries-table\n                thead\n                  tr\n                    th(style=\"width: 90px;\") Avg Time\n                    th(style=\"width: 90px;\") Max Time\n                    th(style=\"width: 80px;\") Calls\n                    th(style=\"width: 85px;\") Rows\n                    th(style=\"width: 130px;\") Target Table\n                    th Query\n                    th(style=\"width: 90px;\") Actions\n                tbody\n                  tr\n                    td(colspan=\"7\", class=\"text-muted text-center\", style=\"padding: 16px;\")\n                      span No slow query data loaded yet. &nbsp;\n                      button.btn-native.btn-native-small.btn-refresh-slow-queries Load Slow Queries\n\n    \u002F\u002F -------------------------------------------------------------\n    \u002F\u002F SECTION 6: INDEX OPTIMIZATION (INVALID, UNUSED & DUPLICATE)\n    \u002F\u002F -------------------------------------------------------------\n    .monitor-section(data-section=\"indexes\", class=expandedSections.indexes ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Index Optimization & Health (Invalid, Unused & Duplicate)\n        span.section-summary-text= sectionSummaries.indexes || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Index Analysis\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .invalid-indexes-wrapper(style=\"display: none;\")\n          .section-subhead(style=\"color: #c93400;\") Broken \u002F Invalid Indexes (indisvalid = false)\n          .section-table-toolbar\n            .toolbar-stats-text Failed concurrent builds &bull; skipped by queries but updated on every write\n            button.btn-native.btn-native-small.btn-refresh-indexes(title=\"Refresh Index Analysis\")\n              +refreshIcon(10)\n              span Refresh Indexes\n          .rescol-wrapper.with-borders\n            .rescol-content-wrapper\n              table.invalid-indexes-table\n                thead\n                  tr\n                    th Table Name\n                    th Index Name\n                    th(style=\"width: 110px;\") Index Size\n                    th(style=\"width: 90px;\") Status\n                    th(style=\"width: 250px;\") Actions\n                tbody\n                  tr\n                    td(colspan=\"5\", class=\"text-muted text-center\", style=\"padding: 16px;\") No invalid indexes analyzed yet.\n\n        .section-subhead.unused-indexes-heading(style=\"margin-top: 16px;\") Unused Indexes (idx_scan = 0 &bull; consuming storage and write I\u002FO)\n        .section-table-toolbar\n          .toolbar-stats-text Unused Indexes (idx_scan = 0 &bull; consuming storage and write I\u002FO)\n          button.btn-native.btn-native-small.btn-refresh-indexes(title=\"Refresh Index Analysis\")\n            +refreshIcon(10)\n            span Refresh Indexes\n\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.unused-indexes-table\n              thead\n                tr\n                  th Table Name\n                  th Index Name\n                  th(style=\"width: 110px;\") Index Size\n                  th(style=\"width: 90px;\") Scans\n                  th(style=\"width: 140px;\") Actions\n              tbody\n                tr\n                  td(colspan=\"5\", class=\"text-muted text-center\", style=\"padding: 16px;\") No unused indexes analyzed yet.\n\n        .section-subhead(style=\"margin-top: 16px;\") Duplicate & Redundant Indexes (Exact same columns & opclass)\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.duplicate-indexes-table\n              thead\n                tr\n                  th Table Name\n                  th Duplicate Index\n                  th Redundant Of\n                  th(style=\"width: 110px;\") Index Size\n                  th(style=\"width: 140px;\") Actions\n              tbody\n                tr\n                  td(colspan=\"5\", class=\"text-muted text-center\", style=\"padding: 16px;\") No duplicate indexes analyzed yet.\n"};
;
    var locals_for_with = (locals || {});
    
    (function (expandedSections, isLive, latencyChartSvg, pug_indent, qpsChartSvg, replicationData, sectionSummaries) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_mixins["refreshIcon"] = pug_interp = function(size){
var block = (this && this.block), attributes = (this && this.attributes) || {};
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n";
pug_html = pug_html + pug_indent.join("");
pug_html = pug_html + "\u003Csvg" + (" class=\"icon-refresh-svg\""+" viewBox=\"0 0 16 16\""+pug.attr("width", size, true, false)+pug.attr("height", size, true, false)+" fill=\"currentColor\" aria-hidden=\"true\"") + "\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n  ";
pug_html = pug_html + pug_indent.join("");
pug_html = pug_html + "\u003Cpath fill-rule=\"evenodd\" d=\"M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z\"\u003E\u003C\u002Fpath\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n  ";
pug_html = pug_html + pug_indent.join("");
pug_html = pug_html + "\u003Cpath d=\"M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z\"\u003E\u003C\u002Fpath\u003E\n";
pug_html = pug_html + pug_indent.join("");
pug_html = pug_html + "\u003C\u002Fsvg\u003E";
};
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"monitoring-view\"\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"monitor-toolbar\"\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"toolbar-left\"\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"monitor-subtitle\"\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Real-time performance & server diagnostics\u003C\u002Fspan\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"uptime-chip\" style=\"display: none;\" title=\"PostgreSQL Server Uptime\"\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"uptime-dot\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"uptime-label\"\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Uptime:\u003C\u002Fspan\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong class=\"uptime-value\"\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fstrong\u003E\u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"toolbar-right\"\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cbutton" + (pug.attr("class", pug.classes(["btn-native","btn-toggle-live",isLive ? 'active' : ''], [false,false,true]), false, false)+pug.attr("title", isLive ? "Pause Live Monitoring" : "Resume Live Monitoring", true, false)) + "\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"live-pulse-dot\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"live-status-text\"\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = isLive ? "Live Monitoring (3s)" : "Monitoring Paused") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cbutton class=\"btn-native btn-global-refresh\" title=\"Refresh All Sections\"\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("        ");
pug_mixins["refreshIcon"](12);
pug_indent.pop();
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"btn-text\"\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Refresh All\u003C\u002Fspan\u003E\n      \u003C\u002Fbutton\u003E\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"monitor-sections-container\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- SECTION 1: OVERVIEW & REAL-TIME ACTIVITY--\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv" + (pug.attr("class", pug.classes(["monitor-section",expandedSections.overview ? 'expanded' : ''], [false,true]), false, false)+" data-section=\"overview\"") + "\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-header\"\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"disclosure-triangle\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-title\"\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Server Overview & Real-Time Activity\u003C\u002Fspan\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-badge badge-realtime\"\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Real-time (3s)\u003C\u002Fspan\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-summary-text\"\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sectionSummaries.overview || "Loading real-time overview...") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-actions\"\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"btn-section-icon btn-section-refresh\" title=\"Refresh Overview\"\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("            ");
pug_mixins["refreshIcon"](11);
pug_indent.pop();
pug_html = pug_html + "\n          \u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-body\"\u003E";
;pug_debug_line = 37;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"metric-cards-grid\"\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"metric-card\"\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-title\"\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Total Connections\u003C\u002Fdiv\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-value metric-conns-val\"\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "- \u002F -\u003C\u002Fdiv\u003E";
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-progress-track\"\u003E";
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cdiv class=\"metric-progress-bar metric-conns-bar\" style=\"width: 0%\"\u003E\u003C\u002Fdiv\u003E\n            \u003C\u002Fdiv\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-subtitle metric-conns-sub\"\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Loading connections...\u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"metric-card\"\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-title\"\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Buffer Cache Hit Ratio\u003C\u002Fdiv\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-value metric-cache-val\"\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "- %\u003C\u002Fdiv\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-subtitle metric-cache-sub\"\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Analyzing buffer hit rate...\u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"metric-card\"\u003E";
;pug_debug_line = 51;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-title\"\u003E";
;pug_debug_line = 51;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Throughput\u003C\u002Fdiv\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-value metric-qps-val\"\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "0 tx\u002Fs\u003C\u002Fdiv\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-subtitle metric-qps-sub\"\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Transactions commit\u002Frollback\u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"metric-card\"\u003E";
;pug_debug_line = 56;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-title\"\u003E";
;pug_debug_line = 56;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Active Query Load\u003C\u002Fdiv\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-value metric-load-val\"\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "0 ms\u003C\u002Fdiv\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"metric-subtitle metric-load-sub\"\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Cumulative active duration\u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 60;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"charts-grid\"\u003E";
;pug_debug_line = 61;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"chart-box\"\u003E";
;pug_debug_line = 62;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"chart-header\"\u003E";
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"chart-title\"\u003E";
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Throughput (Transactions \u002F Second)\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"chart-container chart-container-qps\"\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + (null == (pug_interp = qpsChartSvg) ? "" : pug_interp) + "\u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"chart-box\"\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"chart-header\"\u003E";
;pug_debug_line = 68;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"chart-title\"\u003E";
;pug_debug_line = 68;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Summed Active Query Latency (ms)\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 69;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"chart-container chart-container-latency\"\u003E";
;pug_debug_line = 69;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + (null == (pug_interp = latencyChartSvg) ? "" : pug_interp) + "\u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 71;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"invalid-indexes-banner\" style=\"display: none;\"\u003E";
;pug_debug_line = 72;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"banner-left\"\u003E";
;pug_debug_line = 73;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"banner-icon\"\u003E";
;pug_debug_line = 73;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "⚠️\u003C\u002Fspan\u003E";
;pug_debug_line = 74;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"banner-text\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 75;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"btn-native btn-native-small btn-banner-jump\"\u003E";
;pug_debug_line = 75;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Jump to Indexes &darr;\u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 77;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 78;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- SECTION 2: ACTIVE & WAITING QUERIES--\u003E";
;pug_debug_line = 79;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 80;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv" + (pug.attr("class", pug.classes(["monitor-section",expandedSections.queries ? 'expanded' : ''], [false,true]), false, false)+" data-section=\"queries\"") + "\u003E";
;pug_debug_line = 81;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-header\"\u003E";
;pug_debug_line = 82;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"disclosure-triangle\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 83;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-title\"\u003E";
;pug_debug_line = 83;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Active & Waiting Queries\u003C\u002Fspan\u003E";
;pug_debug_line = 84;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-summary-text\"\u003E";
;pug_debug_line = 84;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sectionSummaries.queries || "") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
;pug_debug_line = 85;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-actions\"\u003E";
;pug_debug_line = 86;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"btn-section-icon btn-section-refresh\" title=\"Refresh Active Queries\"\u003E";
;pug_debug_line = 87;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("            ");
pug_mixins["refreshIcon"](11);
pug_indent.pop();
pug_html = pug_html + "\n          \u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 89;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-body\"\u003E";
;pug_debug_line = 90;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"lock-conflicts-banner\" style=\"display: none;\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 91;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 92;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 93;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Ctable class=\"active-queries-table\"\u003E";
;pug_debug_line = 94;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cthead\u003E";
;pug_debug_line = 95;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 96;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 70px;\"\u003E";
;pug_debug_line = 96;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "PID\u003C\u002Fth\u003E";
;pug_debug_line = 97;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 90px;\"\u003E";
;pug_debug_line = 97;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "User\u003C\u002Fth\u003E";
;pug_debug_line = 98;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 140px;\"\u003E";
;pug_debug_line = 98;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Client Name\u003C\u002Fth\u003E";
;pug_debug_line = 99;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 130px;\"\u003E";
;pug_debug_line = 99;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Client IP\u003C\u002Fth\u003E";
;pug_debug_line = 100;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 80px;\"\u003E";
;pug_debug_line = 100;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "State\u003C\u002Fth\u003E";
;pug_debug_line = 101;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 110px;\"\u003E";
;pug_debug_line = 101;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Wait Event\u003C\u002Fth\u003E";
;pug_debug_line = 102;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 85px;\"\u003E";
;pug_debug_line = 102;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Duration\u003C\u002Fth\u003E";
;pug_debug_line = 103;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth\u003E";
;pug_debug_line = 103;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Query\u003C\u002Fth\u003E";
;pug_debug_line = 104;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 150px;\"\u003E";
;pug_debug_line = 104;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Actions\u003C\u002Fth\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Fthead\u003E";
;pug_debug_line = 105;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Ctbody\u003E";
;pug_debug_line = 106;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 107;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Ctd class=\"text-muted text-center\" colspan=\"9\" style=\"padding: 16px;\"\u003E";
;pug_debug_line = 107;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "No active queries loaded.\u003C\u002Ftd\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Ftbody\u003E\n            \u003C\u002Ftable\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 109;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 110;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- SECTION 2: STORAGE & INDEX MEMORY FIT--\u003E";
;pug_debug_line = 111;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 112;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv" + (pug.attr("class", pug.classes(["monitor-section",expandedSections.storage ? 'expanded' : ''], [false,true]), false, false)+" data-section=\"storage\"") + "\u003E";
;pug_debug_line = 113;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-header\"\u003E";
;pug_debug_line = 114;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"disclosure-triangle\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 115;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-title\"\u003E";
;pug_debug_line = 115;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Storage & Memory Buffer Fit\u003C\u002Fspan\u003E";
;pug_debug_line = 116;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-summary-text\"\u003E";
;pug_debug_line = 116;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sectionSummaries.storage || "") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
;pug_debug_line = 117;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-actions\"\u003E";
;pug_debug_line = 118;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"btn-section-icon btn-section-refresh\" title=\"Refresh Storage Stats\"\u003E";
;pug_debug_line = 119;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("            ");
pug_mixins["refreshIcon"](11);
pug_indent.pop();
pug_html = pug_html + "\n          \u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 121;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-body\"\u003E";
;pug_debug_line = 122;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"storage-buffer-gauge-card\"\u003E";
;pug_debug_line = 123;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"gauge-header\"\u003E";
;pug_debug_line = 124;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"gauge-header-info\"\u003E";
;pug_debug_line = 125;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cdiv class=\"gauge-main-title\"\u003E";
;pug_debug_line = 125;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Index Memory Cache Fit\u003C\u002Fdiv\u003E";
;pug_debug_line = 126;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cdiv class=\"gauge-sub-title\"\u003E";
;pug_debug_line = 126;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Active index footprint vs shared_buffers (L1) and OS page cache (L2)\u003C\u002Fdiv\u003E\n            \u003C\u002Fdiv\u003E";
;pug_debug_line = 127;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"gauge-header-badge\"\u003E";
;pug_debug_line = 128;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"storage-fit-badge badge-fit-normal\"\u003E";
;pug_debug_line = 128;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 130;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"gauge-bar-wrapper\"\u003E";
;pug_debug_line = 131;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"gauge-bar-info\"\u003E";
;pug_debug_line = 132;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cdiv class=\"info-active\"\u003E";
;pug_debug_line = 133;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"info-label\"\u003E";
;pug_debug_line = 133;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Active Indexes: \u003C\u002Fspan\u003E";
;pug_debug_line = 134;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong class=\"storage-gauge-active-val\"\u003E";
;pug_debug_line = 134;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fstrong\u003E";
;pug_debug_line = 135;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"storage-gauge-unused-note info-unused\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 136;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cdiv class=\"info-buffers\"\u003E";
;pug_debug_line = 137;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"info-label\"\u003E";
;pug_debug_line = 137;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "shared_buffers: \u003C\u002Fspan\u003E";
;pug_debug_line = 138;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong class=\"storage-gauge-buffers-val\"\u003E";
;pug_debug_line = 138;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fstrong\u003E";
;pug_debug_line = 139;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"storage-gauge-pct info-pct\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\n            \u003C\u002Fdiv\u003E";
;pug_debug_line = 140;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"gauge-bar-track\"\u003E";
;pug_debug_line = 141;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cdiv class=\"gauge-bar-fill storage-gauge-fill\" style=\"width: 0%\"\u003E\u003C\u002Fdiv\u003E\n            \u003C\u002Fdiv\u003E";
;pug_debug_line = 142;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"gauge-bar-scale\"\u003E";
;pug_debug_line = 143;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 143;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "0%\u003C\u002Fspan\u003E";
;pug_debug_line = 144;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 144;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "50%\u003C\u002Fspan\u003E";
;pug_debug_line = 145;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 145;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "100% (shared_buffers)\u003C\u002Fspan\u003E";
;pug_debug_line = 146;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 146;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "&gt;100% (OS Page Cache)\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 148;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"storage-metrics-chips\"\u003E";
;pug_debug_line = 149;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"storage-chip\"\u003E";
;pug_debug_line = 150;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"chip-label\"\u003E";
;pug_debug_line = 150;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Total DB Size\u003C\u002Fspan\u003E";
;pug_debug_line = 151;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong class=\"chip-val storage-db-size-val\"\u003E";
;pug_debug_line = 151;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fstrong\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 152;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"storage-chip\"\u003E";
;pug_debug_line = 153;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"chip-label\"\u003E";
;pug_debug_line = 153;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Active Indexes\u003C\u002Fspan\u003E";
;pug_debug_line = 154;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong class=\"chip-val storage-active-index-size-val\"\u003E";
;pug_debug_line = 154;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fstrong\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 155;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"storage-chip chip-unused-indexes\" style=\"display: none;\"\u003E";
;pug_debug_line = 156;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"chip-label\"\u003E";
;pug_debug_line = 156;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Unused Indexes\u003C\u002Fspan\u003E";
;pug_debug_line = 157;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong class=\"chip-val storage-unused-index-size-val\"\u003E";
;pug_debug_line = 157;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fstrong\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 158;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"storage-chip\"\u003E";
;pug_debug_line = 159;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"chip-label\"\u003E";
;pug_debug_line = 159;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Total Indexes\u003C\u002Fspan\u003E";
;pug_debug_line = 160;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong class=\"chip-val storage-index-size-val\"\u003E";
;pug_debug_line = 160;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fstrong\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 161;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"storage-chip\"\u003E";
;pug_debug_line = 162;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"chip-label\"\u003E";
;pug_debug_line = 162;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "shared_buffers (L1)\u003C\u002Fspan\u003E";
;pug_debug_line = 163;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong class=\"chip-val storage-buffers-val\"\u003E";
;pug_debug_line = 163;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fstrong\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 164;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"storage-chip\"\u003E";
;pug_debug_line = 165;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"chip-label\"\u003E";
;pug_debug_line = 165;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "effective_cache_size (L2)\u003C\u002Fspan\u003E";
;pug_debug_line = 166;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong class=\"chip-val storage-cache-val\"\u003E";
;pug_debug_line = 166;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fstrong\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 167;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"storage-chip\"\u003E";
;pug_debug_line = 168;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"chip-label\"\u003E";
;pug_debug_line = 168;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "work_mem\u003C\u002Fspan\u003E";
;pug_debug_line = 169;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong class=\"chip-val storage-workmem-val\"\u003E";
;pug_debug_line = 169;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "-\u003C\u002Fstrong\u003E\u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 171;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-subhead\"\u003E";
;pug_debug_line = 171;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Top 10 Tables by Disk & Index Footprint\u003C\u002Fdiv\u003E";
;pug_debug_line = 172;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 173;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 174;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Ctable class=\"top-tables-table\"\u003E";
;pug_debug_line = 175;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cthead\u003E";
;pug_debug_line = 176;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 177;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth\u003E";
;pug_debug_line = 177;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Table Name\u003C\u002Fth\u003E";
;pug_debug_line = 178;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 90px;\"\u003E";
;pug_debug_line = 178;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Live Rows\u003C\u002Fth\u003E";
;pug_debug_line = 179;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 95px;\"\u003E";
;pug_debug_line = 179;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Table Data\u003C\u002Fth\u003E";
;pug_debug_line = 180;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 170px;\"\u003E";
;pug_debug_line = 180;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Indexes\u003C\u002Fth\u003E";
;pug_debug_line = 181;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 95px;\"\u003E";
;pug_debug_line = 181;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Indexes Size\u003C\u002Fth\u003E";
;pug_debug_line = 182;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 140px;\"\u003E";
;pug_debug_line = 182;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Index Scans\u003C\u002Fth\u003E";
;pug_debug_line = 183;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 95px;\"\u003E";
;pug_debug_line = 183;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Total Size\u003C\u002Fth\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Fthead\u003E";
;pug_debug_line = 184;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Ctbody\u003E";
;pug_debug_line = 185;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 186;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Ctd class=\"text-muted text-center\" colspan=\"7\" style=\"padding: 14px;\"\u003E";
;pug_debug_line = 186;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "No storage details loaded.\u003C\u002Ftd\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Ftbody\u003E\n            \u003C\u002Ftable\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 188;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 189;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- SECTION 3: VACUUM & BLOAT HEALTH--\u003E";
;pug_debug_line = 190;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 191;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv" + (pug.attr("class", pug.classes(["monitor-section",expandedSections.vacuum ? 'expanded' : ''], [false,true]), false, false)+" data-section=\"vacuum\"") + "\u003E";
;pug_debug_line = 192;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-header\"\u003E";
;pug_debug_line = 193;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"disclosure-triangle\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 194;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-title\"\u003E";
;pug_debug_line = 194;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Vacuum & Table Bloat Health\u003C\u002Fspan\u003E";
;pug_debug_line = 195;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-summary-text\"\u003E";
;pug_debug_line = 195;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sectionSummaries.vacuum || "") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
;pug_debug_line = 196;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-actions\"\u003E";
;pug_debug_line = 197;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"btn-section-icon btn-section-refresh\" title=\"Refresh Vacuum Stats\"\u003E";
;pug_debug_line = 198;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("            ");
pug_mixins["refreshIcon"](11);
pug_indent.pop();
pug_html = pug_html + "\n          \u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 200;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-body\"\u003E";
;pug_debug_line = 201;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"vacuum-progress-block\" style=\"display: none;\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 203;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-subhead\"\u003E";
;pug_debug_line = 203;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Tables with Dead Tuples & Autovacuum Schedule\u003C\u002Fdiv\u003E";
;pug_debug_line = 204;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 205;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 206;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Ctable class=\"table-bloat-table\"\u003E";
;pug_debug_line = 207;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cthead\u003E";
;pug_debug_line = 208;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 209;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth\u003E";
;pug_debug_line = 209;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Table Name\u003C\u002Fth\u003E";
;pug_debug_line = 210;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 100px;\"\u003E";
;pug_debug_line = 210;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Live Rows\u003C\u002Fth\u003E";
;pug_debug_line = 211;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 100px;\"\u003E";
;pug_debug_line = 211;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Dead Rows\u003C\u002Fth\u003E";
;pug_debug_line = 212;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 85px;\"\u003E";
;pug_debug_line = 212;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Dead %\u003C\u002Fth\u003E";
;pug_debug_line = 213;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 120px;\"\u003E";
;pug_debug_line = 213;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Last Autovacuum\u003C\u002Fth\u003E";
;pug_debug_line = 214;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 90px;\"\u003E";
;pug_debug_line = 214;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Auto Count\u003C\u002Fth\u003E";
;pug_debug_line = 215;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 120px;\"\u003E";
;pug_debug_line = 215;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Status\u003C\u002Fth\u003E";
;pug_debug_line = 216;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 185px;\"\u003E";
;pug_debug_line = 216;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Actions\u003C\u002Fth\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Fthead\u003E";
;pug_debug_line = 217;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Ctbody\u003E";
;pug_debug_line = 218;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 219;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Ctd class=\"text-muted text-center\" colspan=\"8\" style=\"padding: 14px;\"\u003E";
;pug_debug_line = 219;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "No vacuum statistics loaded.\u003C\u002Ftd\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Ftbody\u003E\n            \u003C\u002Ftable\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 221;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 222;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- SECTION 4: STREAMING REPLICATION & WAL--\u003E";
;pug_debug_line = 223;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 224;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv" + (pug.attr("class", pug.classes(["monitor-section",expandedSections.replication ? 'expanded' : ''], [false,true]), false, false)+" data-section=\"replication\""+pug.attr("style", pug.style(replicationData && replicationData.isConfigured ? '' : 'display: none;'), true, false)) + "\u003E";
;pug_debug_line = 225;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-header\"\u003E";
;pug_debug_line = 226;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"disclosure-triangle\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 227;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-title\"\u003E";
;pug_debug_line = 227;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Streaming Replication & WAL Slots\u003C\u002Fspan\u003E";
;pug_debug_line = 228;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-summary-text\"\u003E";
;pug_debug_line = 228;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sectionSummaries.replication || "") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
;pug_debug_line = 229;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-actions\"\u003E";
;pug_debug_line = 230;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"btn-section-icon btn-section-refresh\" title=\"Refresh Replication Stats\"\u003E";
;pug_debug_line = 231;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("            ");
pug_mixins["refreshIcon"](11);
pug_indent.pop();
pug_html = pug_html + "\n          \u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 233;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-body\"\u003E";
;pug_debug_line = 234;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-subhead\"\u003E";
;pug_debug_line = 234;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Standby Replicas & Sync Status\u003C\u002Fdiv\u003E";
;pug_debug_line = 235;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 236;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 237;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Ctable class=\"replication-nodes-table\"\u003E";
;pug_debug_line = 238;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cthead\u003E";
;pug_debug_line = 239;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 240;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth\u003E";
;pug_debug_line = 240;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Node \u002F Application\u003C\u002Fth\u003E";
;pug_debug_line = 241;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 90px;\"\u003E";
;pug_debug_line = 241;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Mode\u003C\u002Fth\u003E";
;pug_debug_line = 242;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 100px;\"\u003E";
;pug_debug_line = 242;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "State\u003C\u002Fth\u003E";
;pug_debug_line = 243;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 120px;\"\u003E";
;pug_debug_line = 243;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Lag (Bytes)\u003C\u002Fth\u003E";
;pug_debug_line = 244;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth\u003E";
;pug_debug_line = 244;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Lag (Time)\u003C\u002Fth\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Fthead\u003E";
;pug_debug_line = 245;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Ctbody\u003E";
;pug_debug_line = 246;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 247;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Ctd class=\"text-muted text-center\" colspan=\"5\" style=\"padding: 14px;\"\u003E";
;pug_debug_line = 247;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "No replication details loaded.\u003C\u002Ftd\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Ftbody\u003E\n            \u003C\u002Ftable\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 249;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-subhead\"\u003E";
;pug_debug_line = 249;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Replication Slots & Disk Retention\u003C\u002Fdiv\u003E";
;pug_debug_line = 250;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"replication-slots-list\"\u003E";
;pug_debug_line = 251;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"text-muted\"\u003E";
;pug_debug_line = 251;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Checking replication slots...\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 253;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 254;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- SECTION 5: SLOW QUERIES INSIGHTS--\u003E";
;pug_debug_line = 255;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 256;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv" + (pug.attr("class", pug.classes(["monitor-section",expandedSections.slow_queries ? 'expanded' : ''], [false,true]), false, false)+" data-section=\"slow_queries\"") + "\u003E";
;pug_debug_line = 257;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-header\"\u003E";
;pug_debug_line = 258;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"disclosure-triangle\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 259;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-title\"\u003E";
;pug_debug_line = 259;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Top Slow Queries (pg_stat_statements)\u003C\u002Fspan\u003E";
;pug_debug_line = 260;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-summary-text\"\u003E";
;pug_debug_line = 260;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sectionSummaries.slow_queries || "") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
;pug_debug_line = 261;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-actions\"\u003E";
;pug_debug_line = 262;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"btn-section-icon btn-section-refresh\" title=\"Refresh Slow Queries\"\u003E";
;pug_debug_line = 263;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("            ");
pug_mixins["refreshIcon"](11);
pug_indent.pop();
pug_html = pug_html + "\n          \u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 265;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-body\"\u003E";
;pug_debug_line = 266;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"slow-queries-not-installed\" style=\"display: none;\"\u003E";
;pug_debug_line = 267;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"mac-callout-box\"\u003E";
;pug_debug_line = 268;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 268;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Extension pg_stat_statements is not enabled.\u003C\u002Fstrong\u003E";
;pug_debug_line = 269;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cp\u003E";
;pug_debug_line = 269;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "This PostgreSQL extension tracks cumulative execution statistics across all queries.\u003C\u002Fp\u003E";
;pug_debug_line = 270;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"btn-native btn-install-statements\"\u003E";
;pug_debug_line = 270;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Enable Extension Now (CREATE EXTENSION)\u003C\u002Fbutton\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 272;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"slow-queries-installed\"\u003E";
;pug_debug_line = 273;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"section-table-toolbar\"\u003E";
;pug_debug_line = 274;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"toolbar-stats-text\"\u003E";
;pug_debug_line = 274;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Showing top queries ranked by average execution time\u003C\u002Fdiv\u003E";
;pug_debug_line = 275;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"btn-native btn-native-small btn-refresh-slow-queries\" title=\"Refresh Slow Queries\"\u003E";
;pug_debug_line = 276;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("              ");
pug_mixins["refreshIcon"](10);
pug_indent.pop();
;pug_debug_line = 277;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 277;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Refresh Slow Queries\u003C\u002Fspan\u003E\n            \u003C\u002Fbutton\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 278;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 279;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 280;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Ctable class=\"slow-queries-table\"\u003E";
;pug_debug_line = 281;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Cthead\u003E";
;pug_debug_line = 282;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Ctr\u003E";
;pug_debug_line = 283;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth style=\"width: 90px;\"\u003E";
;pug_debug_line = 283;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Avg Time\u003C\u002Fth\u003E";
;pug_debug_line = 284;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth style=\"width: 90px;\"\u003E";
;pug_debug_line = 284;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Max Time\u003C\u002Fth\u003E";
;pug_debug_line = 285;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth style=\"width: 80px;\"\u003E";
;pug_debug_line = 285;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Calls\u003C\u002Fth\u003E";
;pug_debug_line = 286;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth style=\"width: 85px;\"\u003E";
;pug_debug_line = 286;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Rows\u003C\u002Fth\u003E";
;pug_debug_line = 287;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth style=\"width: 130px;\"\u003E";
;pug_debug_line = 287;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Target Table\u003C\u002Fth\u003E";
;pug_debug_line = 288;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth\u003E";
;pug_debug_line = 288;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Query\u003C\u002Fth\u003E";
;pug_debug_line = 289;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth style=\"width: 90px;\"\u003E";
;pug_debug_line = 289;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Actions\u003C\u002Fth\u003E\n                  \u003C\u002Ftr\u003E\n                \u003C\u002Fthead\u003E";
;pug_debug_line = 290;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctbody\u003E";
;pug_debug_line = 291;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Ctr\u003E";
;pug_debug_line = 292;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Ctd class=\"text-muted text-center\" colspan=\"7\" style=\"padding: 16px;\"\u003E";
;pug_debug_line = 293;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 293;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "No slow query data loaded yet. &nbsp;\u003C\u002Fspan\u003E";
;pug_debug_line = 294;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                      \u003Cbutton class=\"btn-native btn-native-small btn-refresh-slow-queries\"\u003E";
;pug_debug_line = 294;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Load Slow Queries\u003C\u002Fbutton\u003E\n                    \u003C\u002Ftd\u003E\n                  \u003C\u002Ftr\u003E\n                \u003C\u002Ftbody\u003E\n              \u003C\u002Ftable\u003E\n            \u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 296;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 297;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- SECTION 6: INDEX OPTIMIZATION (INVALID, UNUSED & DUPLICATE)--\u003E";
;pug_debug_line = 298;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003C!-- ---------------------------------------------------------------\u003E";
;pug_debug_line = 299;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv" + (pug.attr("class", pug.classes(["monitor-section",expandedSections.indexes ? 'expanded' : ''], [false,true]), false, false)+" data-section=\"indexes\"") + "\u003E";
;pug_debug_line = 300;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-header\"\u003E";
;pug_debug_line = 301;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"disclosure-triangle\"\u003E\u003C\u002Fspan\u003E";
;pug_debug_line = 302;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-title\"\u003E";
;pug_debug_line = 302;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Index Optimization & Health (Invalid, Unused & Duplicate)\u003C\u002Fspan\u003E";
;pug_debug_line = 303;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"section-summary-text\"\u003E";
;pug_debug_line = 303;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sectionSummaries.indexes || "") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
;pug_debug_line = 304;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-actions\"\u003E";
;pug_debug_line = 305;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"btn-section-icon btn-section-refresh\" title=\"Refresh Index Analysis\"\u003E";
;pug_debug_line = 306;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("            ");
pug_mixins["refreshIcon"](11);
pug_indent.pop();
pug_html = pug_html + "\n          \u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 308;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"monitor-section-body\"\u003E";
;pug_debug_line = 309;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"invalid-indexes-wrapper\" style=\"display: none;\"\u003E";
;pug_debug_line = 310;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"section-subhead\" style=\"color: #c93400;\"\u003E";
;pug_debug_line = 310;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Broken \u002F Invalid Indexes (indisvalid = false)\u003C\u002Fdiv\u003E";
;pug_debug_line = 311;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"section-table-toolbar\"\u003E";
;pug_debug_line = 312;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"toolbar-stats-text\"\u003E";
;pug_debug_line = 312;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Failed concurrent builds &bull; skipped by queries but updated on every write\u003C\u002Fdiv\u003E";
;pug_debug_line = 313;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"btn-native btn-native-small btn-refresh-indexes\" title=\"Refresh Index Analysis\"\u003E";
;pug_debug_line = 314;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("              ");
pug_mixins["refreshIcon"](10);
pug_indent.pop();
;pug_debug_line = 315;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 315;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Refresh Indexes\u003C\u002Fspan\u003E\n            \u003C\u002Fbutton\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 316;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 317;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 318;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Ctable class=\"invalid-indexes-table\"\u003E";
;pug_debug_line = 319;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Cthead\u003E";
;pug_debug_line = 320;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Ctr\u003E";
;pug_debug_line = 321;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth\u003E";
;pug_debug_line = 321;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Table Name\u003C\u002Fth\u003E";
;pug_debug_line = 322;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth\u003E";
;pug_debug_line = 322;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Index Name\u003C\u002Fth\u003E";
;pug_debug_line = 323;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth style=\"width: 110px;\"\u003E";
;pug_debug_line = 323;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Index Size\u003C\u002Fth\u003E";
;pug_debug_line = 324;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth style=\"width: 90px;\"\u003E";
;pug_debug_line = 324;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Status\u003C\u002Fth\u003E";
;pug_debug_line = 325;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Cth style=\"width: 250px;\"\u003E";
;pug_debug_line = 325;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Actions\u003C\u002Fth\u003E\n                  \u003C\u002Ftr\u003E\n                \u003C\u002Fthead\u003E";
;pug_debug_line = 326;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctbody\u003E";
;pug_debug_line = 327;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Ctr\u003E";
;pug_debug_line = 328;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                    \u003Ctd class=\"text-muted text-center\" colspan=\"5\" style=\"padding: 16px;\"\u003E";
;pug_debug_line = 328;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "No invalid indexes analyzed yet.\u003C\u002Ftd\u003E\n                  \u003C\u002Ftr\u003E\n                \u003C\u002Ftbody\u003E\n              \u003C\u002Ftable\u003E\n            \u003C\u002Fdiv\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 330;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-subhead unused-indexes-heading\" style=\"margin-top: 16px;\"\u003E";
;pug_debug_line = 330;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Unused Indexes (idx_scan = 0 &bull; consuming storage and write I\u002FO)\u003C\u002Fdiv\u003E";
;pug_debug_line = 331;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-table-toolbar\"\u003E";
;pug_debug_line = 332;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"toolbar-stats-text\"\u003E";
;pug_debug_line = 332;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Unused Indexes (idx_scan = 0 &bull; consuming storage and write I\u002FO)\u003C\u002Fdiv\u003E";
;pug_debug_line = 333;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"btn-native btn-native-small btn-refresh-indexes\" title=\"Refresh Index Analysis\"\u003E";
;pug_debug_line = 334;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_indent.push("            ");
pug_mixins["refreshIcon"](10);
pug_indent.pop();
;pug_debug_line = 335;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 335;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Refresh Indexes\u003C\u002Fspan\u003E\n          \u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 337;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 338;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 339;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Ctable class=\"unused-indexes-table\"\u003E";
;pug_debug_line = 340;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cthead\u003E";
;pug_debug_line = 341;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 342;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth\u003E";
;pug_debug_line = 342;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Table Name\u003C\u002Fth\u003E";
;pug_debug_line = 343;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth\u003E";
;pug_debug_line = 343;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Index Name\u003C\u002Fth\u003E";
;pug_debug_line = 344;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 110px;\"\u003E";
;pug_debug_line = 344;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Index Size\u003C\u002Fth\u003E";
;pug_debug_line = 345;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 90px;\"\u003E";
;pug_debug_line = 345;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Scans\u003C\u002Fth\u003E";
;pug_debug_line = 346;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 140px;\"\u003E";
;pug_debug_line = 346;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Actions\u003C\u002Fth\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Fthead\u003E";
;pug_debug_line = 347;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Ctbody\u003E";
;pug_debug_line = 348;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 349;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Ctd class=\"text-muted text-center\" colspan=\"5\" style=\"padding: 16px;\"\u003E";
;pug_debug_line = 349;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "No unused indexes analyzed yet.\u003C\u002Ftd\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Ftbody\u003E\n            \u003C\u002Ftable\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 351;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"section-subhead\" style=\"margin-top: 16px;\"\u003E";
;pug_debug_line = 351;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Duplicate & Redundant Indexes (Exact same columns & opclass)\u003C\u002Fdiv\u003E";
;pug_debug_line = 352;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 353;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 354;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n            \u003Ctable class=\"duplicate-indexes-table\"\u003E";
;pug_debug_line = 355;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Cthead\u003E";
;pug_debug_line = 356;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 357;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth\u003E";
;pug_debug_line = 357;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Table Name\u003C\u002Fth\u003E";
;pug_debug_line = 358;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth\u003E";
;pug_debug_line = 358;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Duplicate Index\u003C\u002Fth\u003E";
;pug_debug_line = 359;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth\u003E";
;pug_debug_line = 359;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Redundant Of\u003C\u002Fth\u003E";
;pug_debug_line = 360;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 110px;\"\u003E";
;pug_debug_line = 360;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Index Size\u003C\u002Fth\u003E";
;pug_debug_line = 361;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Cth style=\"width: 140px;\"\u003E";
;pug_debug_line = 361;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "Actions\u003C\u002Fth\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Fthead\u003E";
;pug_debug_line = 362;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n              \u003Ctbody\u003E";
;pug_debug_line = 363;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                \u003Ctr\u003E";
;pug_debug_line = 364;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "\n                  \u003Ctd class=\"text-muted text-center\" colspan=\"5\" style=\"padding: 16px;\"\u003E";
;pug_debug_line = 364;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fmonitoring_tab.jade";
pug_html = pug_html + "No duplicate indexes analyzed yet.\u003C\u002Ftd\u003E\n                \u003C\u002Ftr\u003E\n              \u003C\u002Ftbody\u003E\n            \u003C\u002Ftable\u003E\n          \u003C\u002Fdiv\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "expandedSections" in locals_for_with ?
        locals_for_with.expandedSections :
        typeof expandedSections !== 'undefined' ? expandedSections : undefined, "isLive" in locals_for_with ?
        locals_for_with.isLive :
        typeof isLive !== 'undefined' ? isLive : undefined, "latencyChartSvg" in locals_for_with ?
        locals_for_with.latencyChartSvg :
        typeof latencyChartSvg !== 'undefined' ? latencyChartSvg : undefined, "pug_indent" in locals_for_with ?
        locals_for_with.pug_indent :
        typeof pug_indent !== 'undefined' ? pug_indent : undefined, "qpsChartSvg" in locals_for_with ?
        locals_for_with.qpsChartSvg :
        typeof qpsChartSvg !== 'undefined' ? qpsChartSvg : undefined, "replicationData" in locals_for_with ?
        locals_for_with.replicationData :
        typeof replicationData !== 'undefined' ? replicationData : undefined, "sectionSummaries" in locals_for_with ?
        locals_for_with.sectionSummaries :
        typeof sectionSummaries !== 'undefined' ? sectionSummaries : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["monitoring_tab"].content = "mixin refreshIcon(size)\n  svg.icon-refresh-svg(viewBox=\"0 0 16 16\", width=size, height=size, fill=\"currentColor\", aria-hidden=\"true\")\n    path(fill-rule=\"evenodd\", d=\"M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z\")\n    path(d=\"M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z\")\n\n.monitoring-view\n  .monitor-toolbar\n    .toolbar-left\n      span.monitor-subtitle Real-time performance & server diagnostics\n      .uptime-chip(style=\"display: none;\", title=\"PostgreSQL Server Uptime\")\n        span.uptime-dot\n        span.uptime-label Uptime:\n        strong.uptime-value -\n    .toolbar-right\n      button.btn-native.btn-toggle-live(class=isLive ? 'active' : '', title=isLive ? \"Pause Live Monitoring\" : \"Resume Live Monitoring\")\n        span.live-pulse-dot\n        span.live-status-text= isLive ? \"Live Monitoring (3s)\" : \"Monitoring Paused\"\n      button.btn-native.btn-global-refresh(title=\"Refresh All Sections\")\n        +refreshIcon(12)\n        span.btn-text Refresh All\n\n  .monitor-sections-container\n    // -------------------------------------------------------------\n    // SECTION 1: OVERVIEW & REAL-TIME ACTIVITY\n    // -------------------------------------------------------------\n    .monitor-section(data-section=\"overview\", class=expandedSections.overview ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Server Overview & Real-Time Activity\n        span.section-badge.badge-realtime Real-time (3s)\n        span.section-summary-text= sectionSummaries.overview || \"Loading real-time overview...\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Overview\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .metric-cards-grid\n          .metric-card\n            .metric-title Total Connections\n            .metric-value.metric-conns-val - / -\n            .metric-progress-track\n              .metric-progress-bar.metric-conns-bar(style=\"width: 0%\")\n            .metric-subtitle.metric-conns-sub Loading connections...\n          \n          .metric-card\n            .metric-title Buffer Cache Hit Ratio\n            .metric-value.metric-cache-val - %\n            .metric-subtitle.metric-cache-sub Analyzing buffer hit rate...\n          \n          .metric-card\n            .metric-title Throughput\n            .metric-value.metric-qps-val 0 tx/s\n            .metric-subtitle.metric-qps-sub Transactions commit/rollback\n          \n          .metric-card\n            .metric-title Active Query Load\n            .metric-value.metric-load-val 0 ms\n            .metric-subtitle.metric-load-sub Cumulative active duration\n\n        .charts-grid\n          .chart-box\n            .chart-header\n              span.chart-title Throughput (Transactions / Second)\n            .chart-container.chart-container-qps!= qpsChartSvg\n\n          .chart-box\n            .chart-header\n              span.chart-title Summed Active Query Latency (ms)\n            .chart-container.chart-container-latency!= latencyChartSvg\n\n        .invalid-indexes-banner(style=\"display: none;\")\n          .banner-left\n            span.banner-icon ⚠️\n            span.banner-text\n          button.btn-native.btn-native-small.btn-banner-jump Jump to Indexes &darr;\n\n    // -------------------------------------------------------------\n    // SECTION 2: ACTIVE & WAITING QUERIES\n    // -------------------------------------------------------------\n    .monitor-section(data-section=\"queries\", class=expandedSections.queries ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Active & Waiting Queries\n        span.section-summary-text= sectionSummaries.queries || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Active Queries\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .lock-conflicts-banner(style=\"display: none;\")\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.active-queries-table\n              thead\n                tr\n                  th(style=\"width: 70px;\") PID\n                  th(style=\"width: 90px;\") User\n                  th(style=\"width: 140px;\") Client Name\n                  th(style=\"width: 130px;\") Client IP\n                  th(style=\"width: 80px;\") State\n                  th(style=\"width: 110px;\") Wait Event\n                  th(style=\"width: 85px;\") Duration\n                  th Query\n                  th(style=\"width: 150px;\") Actions\n              tbody\n                tr\n                  td(colspan=\"9\", class=\"text-muted text-center\", style=\"padding: 16px;\") No active queries loaded.\n\n    // -------------------------------------------------------------\n    // SECTION 2: STORAGE & INDEX MEMORY FIT\n    // -------------------------------------------------------------\n    .monitor-section(data-section=\"storage\", class=expandedSections.storage ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Storage & Memory Buffer Fit\n        span.section-summary-text= sectionSummaries.storage || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Storage Stats\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .storage-buffer-gauge-card\n          .gauge-header\n            .gauge-header-info\n              .gauge-main-title Index Memory Cache Fit\n              .gauge-sub-title Active index footprint vs shared_buffers (L1) and OS page cache (L2)\n            .gauge-header-badge\n              span.storage-fit-badge.badge-fit-normal -\n\n          .gauge-bar-wrapper\n            .gauge-bar-info\n              .info-active\n                span.info-label Active Indexes: \n                strong.storage-gauge-active-val -\n                span.storage-gauge-unused-note.info-unused\n              .info-buffers\n                span.info-label shared_buffers: \n                strong.storage-gauge-buffers-val -\n                span.storage-gauge-pct.info-pct\n            .gauge-bar-track\n              .gauge-bar-fill.storage-gauge-fill(style=\"width: 0%\")\n            .gauge-bar-scale\n              span 0%\n              span 50%\n              span 100% (shared_buffers)\n              span &gt;100% (OS Page Cache)\n\n          .storage-metrics-chips\n            .storage-chip\n              span.chip-label Total DB Size\n              strong.chip-val.storage-db-size-val -\n            .storage-chip\n              span.chip-label Active Indexes\n              strong.chip-val.storage-active-index-size-val -\n            .storage-chip.chip-unused-indexes(style=\"display: none;\")\n              span.chip-label Unused Indexes\n              strong.chip-val.storage-unused-index-size-val -\n            .storage-chip\n              span.chip-label Total Indexes\n              strong.chip-val.storage-index-size-val -\n            .storage-chip\n              span.chip-label shared_buffers (L1)\n              strong.chip-val.storage-buffers-val -\n            .storage-chip\n              span.chip-label effective_cache_size (L2)\n              strong.chip-val.storage-cache-val -\n            .storage-chip\n              span.chip-label work_mem\n              strong.chip-val.storage-workmem-val -\n\n        .section-subhead Top 10 Tables by Disk & Index Footprint\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.top-tables-table\n              thead\n                tr\n                  th Table Name\n                  th(style=\"width: 90px;\") Live Rows\n                  th(style=\"width: 95px;\") Table Data\n                  th(style=\"width: 170px;\") Indexes\n                  th(style=\"width: 95px;\") Indexes Size\n                  th(style=\"width: 140px;\") Index Scans\n                  th(style=\"width: 95px;\") Total Size\n              tbody\n                tr\n                  td(colspan=\"7\", class=\"text-muted text-center\", style=\"padding: 14px;\") No storage details loaded.\n\n    // -------------------------------------------------------------\n    // SECTION 3: VACUUM & BLOAT HEALTH\n    // -------------------------------------------------------------\n    .monitor-section(data-section=\"vacuum\", class=expandedSections.vacuum ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Vacuum & Table Bloat Health\n        span.section-summary-text= sectionSummaries.vacuum || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Vacuum Stats\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .vacuum-progress-block(style=\"display: none;\")\n\n        .section-subhead Tables with Dead Tuples & Autovacuum Schedule\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.table-bloat-table\n              thead\n                tr\n                  th Table Name\n                  th(style=\"width: 100px;\") Live Rows\n                  th(style=\"width: 100px;\") Dead Rows\n                  th(style=\"width: 85px;\") Dead %\n                  th(style=\"width: 120px;\") Last Autovacuum\n                  th(style=\"width: 90px;\") Auto Count\n                  th(style=\"width: 120px;\") Status\n                  th(style=\"width: 185px;\") Actions\n              tbody\n                tr\n                  td(colspan=\"8\", class=\"text-muted text-center\", style=\"padding: 14px;\") No vacuum statistics loaded.\n\n    // -------------------------------------------------------------\n    // SECTION 4: STREAMING REPLICATION & WAL\n    // -------------------------------------------------------------\n    .monitor-section(data-section=\"replication\", class=expandedSections.replication ? 'expanded' : '', style=replicationData && replicationData.isConfigured ? '' : 'display: none;')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Streaming Replication & WAL Slots\n        span.section-summary-text= sectionSummaries.replication || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Replication Stats\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .section-subhead Standby Replicas & Sync Status\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.replication-nodes-table\n              thead\n                tr\n                  th Node / Application\n                  th(style=\"width: 90px;\") Mode\n                  th(style=\"width: 100px;\") State\n                  th(style=\"width: 120px;\") Lag (Bytes)\n                  th Lag (Time)\n              tbody\n                tr\n                  td(colspan=\"5\", class=\"text-muted text-center\", style=\"padding: 14px;\") No replication details loaded.\n\n        .section-subhead Replication Slots & Disk Retention\n        .replication-slots-list\n          span.text-muted Checking replication slots...\n\n    // -------------------------------------------------------------\n    // SECTION 5: SLOW QUERIES INSIGHTS\n    // -------------------------------------------------------------\n    .monitor-section(data-section=\"slow_queries\", class=expandedSections.slow_queries ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Top Slow Queries (pg_stat_statements)\n        span.section-summary-text= sectionSummaries.slow_queries || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Slow Queries\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .slow-queries-not-installed(style=\"display: none;\")\n          .mac-callout-box\n            strong Extension pg_stat_statements is not enabled.\n            p This PostgreSQL extension tracks cumulative execution statistics across all queries.\n            button.btn-native.btn-install-statements Enable Extension Now (CREATE EXTENSION)\n\n        .slow-queries-installed\n          .section-table-toolbar\n            .toolbar-stats-text Showing top queries ranked by average execution time\n            button.btn-native.btn-native-small.btn-refresh-slow-queries(title=\"Refresh Slow Queries\")\n              +refreshIcon(10)\n              span Refresh Slow Queries\n          .rescol-wrapper.with-borders\n            .rescol-content-wrapper\n              table.slow-queries-table\n                thead\n                  tr\n                    th(style=\"width: 90px;\") Avg Time\n                    th(style=\"width: 90px;\") Max Time\n                    th(style=\"width: 80px;\") Calls\n                    th(style=\"width: 85px;\") Rows\n                    th(style=\"width: 130px;\") Target Table\n                    th Query\n                    th(style=\"width: 90px;\") Actions\n                tbody\n                  tr\n                    td(colspan=\"7\", class=\"text-muted text-center\", style=\"padding: 16px;\")\n                      span No slow query data loaded yet. &nbsp;\n                      button.btn-native.btn-native-small.btn-refresh-slow-queries Load Slow Queries\n\n    // -------------------------------------------------------------\n    // SECTION 6: INDEX OPTIMIZATION (INVALID, UNUSED & DUPLICATE)\n    // -------------------------------------------------------------\n    .monitor-section(data-section=\"indexes\", class=expandedSections.indexes ? 'expanded' : '')\n      .monitor-section-header\n        span.disclosure-triangle\n        span.section-title Index Optimization & Health (Invalid, Unused & Duplicate)\n        span.section-summary-text= sectionSummaries.indexes || \"\"\n        .section-actions\n          button.btn-section-icon.btn-section-refresh(title=\"Refresh Index Analysis\")\n            +refreshIcon(11)\n\n      .monitor-section-body\n        .invalid-indexes-wrapper(style=\"display: none;\")\n          .section-subhead(style=\"color: #c93400;\") Broken / Invalid Indexes (indisvalid = false)\n          .section-table-toolbar\n            .toolbar-stats-text Failed concurrent builds &bull; skipped by queries but updated on every write\n            button.btn-native.btn-native-small.btn-refresh-indexes(title=\"Refresh Index Analysis\")\n              +refreshIcon(10)\n              span Refresh Indexes\n          .rescol-wrapper.with-borders\n            .rescol-content-wrapper\n              table.invalid-indexes-table\n                thead\n                  tr\n                    th Table Name\n                    th Index Name\n                    th(style=\"width: 110px;\") Index Size\n                    th(style=\"width: 90px;\") Status\n                    th(style=\"width: 250px;\") Actions\n                tbody\n                  tr\n                    td(colspan=\"5\", class=\"text-muted text-center\", style=\"padding: 16px;\") No invalid indexes analyzed yet.\n\n        .section-subhead.unused-indexes-heading(style=\"margin-top: 16px;\") Unused Indexes (idx_scan = 0 &bull; consuming storage and write I/O)\n        .section-table-toolbar\n          .toolbar-stats-text Unused Indexes (idx_scan = 0 &bull; consuming storage and write I/O)\n          button.btn-native.btn-native-small.btn-refresh-indexes(title=\"Refresh Index Analysis\")\n            +refreshIcon(10)\n            span Refresh Indexes\n\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.unused-indexes-table\n              thead\n                tr\n                  th Table Name\n                  th Index Name\n                  th(style=\"width: 110px;\") Index Size\n                  th(style=\"width: 90px;\") Scans\n                  th(style=\"width: 140px;\") Actions\n              tbody\n                tr\n                  td(colspan=\"5\", class=\"text-muted text-center\", style=\"padding: 16px;\") No unused indexes analyzed yet.\n\n        .section-subhead(style=\"margin-top: 16px;\") Duplicate & Redundant Indexes (Exact same columns & opclass)\n        .rescol-wrapper.with-borders\n          .rescol-content-wrapper\n            table.duplicate-indexes-table\n              thead\n                tr\n                  th Table Name\n                  th Duplicate Index\n                  th Redundant Of\n                  th(style=\"width: 110px;\") Index Size\n                  th(style=\"width: 140px;\") Actions\n              tbody\n                tr\n                  td(colspan=\"5\", class=\"text-muted text-center\", style=\"padding: 16px;\") No duplicate indexes analyzed yet.\n";
exports["procedures_tab"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade":"h4 Procedures\n\n.rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th name\n          th return type\n          th arguments\n          th language\n          th extension\n          th\n      tbody\n        each proc in procs\n          tr\n            td\n              strong= proc.name\n            td= proc.return_type\n            td\n              span.proc-arg-list= proc.arg_list\n            td= proc.language\n            td= proc.extension\n            td\n              if proc.language != \"c\" && proc.language != 'internal'\n                a(exec=\"editProc('\" + proc.oid + \"', '\" + proc.name + \"')\") Edit\n                != \"&nbsp;\"\n                a(exec=\"procDefinition('\" + proc.oid + \"', '\" + proc.name + \"')\") Source\n                != \"&nbsp;\"\n              a(exec=\"removeProc('\" + proc.oid + \"', '\" + proc.name + \"')\") Delete\n\nfooter\n  - \u002F\u002Fbutton.native-look(exec=\"addColumnForm\") Create Procedure\n  - \u002F\u002Fbutton.native-look(exec=\"addColumnForm\") Create Trigger\n  button.native-look(exec=\"listLanguages\") List Languages\n\nh4 Triggers And Constraints\n\n.rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th Name\n          th Table\n          th Procedure\n          th Event\n          th(title=\"Deferrable\") Deferr.\n          th\n      tbody\n        each trigger in triggers\n          tr\n            td\n              if trigger.constraint_name\n                strong(title=\"Constraint\") C\n                != \"&nbsp;\"\n                = trigger.constraint_name\n              else\n                = trigger.name\n            td= trigger.table_name\n            td= trigger.proc_name\n            td= trigger.typeDesc().join(\", \")\n            td= trigger.tgdeferrable ? \"Yes\" : \"No\"\n            td\n              a(exec=\"editTrigger('\" + trigger.name + \"')\") Edit\n              != \"&nbsp;\"\n              a(exec=\"removeTrigger('\" + trigger.name + \"')\") Delete\n\nfooter\n  - \u002F\u002Fbutton.native-look(exec=\"addColumnForm\") Create Trigger\n"};
;
    var locals_for_with = (locals || {});
    
    (function (procs, triggers) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n\u003Ch4\u003E";
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Procedures\u003C\u002Fh4\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "name\u003C\u002Fth\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "return type\u003C\u002Fth\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "arguments\u003C\u002Fth\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "language\u003C\u002Fth\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "extension\u003C\u002Fth\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E\u003C\u002Fth\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
// iterate procs
;(function(){
  var $$obj = procs;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var proc = $$obj[pug_index0];
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.name) ? "" : pug_interp)) + "\u003C\u002Fstrong\u003E\u003C\u002Ftd\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.return_type) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"proc-arg-list\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.arg_list) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Ftd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.language) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.extension) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
if (proc.language != "c" && proc.language != 'internal') {
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "editProc('" + proc.oid + "', '" + proc.name + "')", true, false)) + "\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Edit\u003C\u002Fa\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (null == (pug_interp = "&nbsp;") ? "" : pug_interp);
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "procDefinition('" + proc.oid + "', '" + proc.name + "')", true, false)) + "\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Source\u003C\u002Fa\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (null == (pug_interp = "&nbsp;") ? "" : pug_interp);
}
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "removeProc('" + proc.oid + "', '" + proc.name + "')", true, false)) + "\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var proc = $$obj[pug_index0];
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.name) ? "" : pug_interp)) + "\u003C\u002Fstrong\u003E\u003C\u002Ftd\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.return_type) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"proc-arg-list\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.arg_list) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Ftd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.language) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = proc.extension) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
if (proc.language != "c" && proc.language != 'internal') {
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "editProc('" + proc.oid + "', '" + proc.name + "')", true, false)) + "\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Edit\u003C\u002Fa\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (null == (pug_interp = "&nbsp;") ? "" : pug_interp);
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "procDefinition('" + proc.oid + "', '" + proc.name + "')", true, false)) + "\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Source\u003C\u002Fa\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (null == (pug_interp = "&nbsp;") ? "" : pug_interp);
}
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "removeProc('" + proc.oid + "', '" + proc.name + "')", true, false)) + "\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n\u003Cfooter\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
//button.native-look(exec="addColumnForm") Create Procedure
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
//button.native-look(exec="addColumnForm") Create Trigger
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"native-look\" exec=\"listLanguages\"\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "List Languages\u003C\u002Fbutton\u003E\n\u003C\u002Ffooter\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n\u003Ch4\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Triggers And Constraints\u003C\u002Fh4\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Name\u003C\u002Fth\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Table\u003C\u002Fth\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Procedure\u003C\u002Fth\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Event\u003C\u002Fth\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth title=\"Deferrable\"\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Deferr.\u003C\u002Fth\u003E";
;pug_debug_line = 51;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E\u003C\u002Fth\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
// iterate triggers
;(function(){
  var $$obj = triggers;
  if ('number' == typeof $$obj.length) {
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var trigger = $$obj[pug_index1];
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 56;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
if (trigger.constraint_name) {
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Cstrong title=\"Constraint\"\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "C\u003C\u002Fstrong\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (null == (pug_interp = "&nbsp;") ? "" : pug_interp);
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.constraint_name) ? "" : pug_interp));
}
else {
;pug_debug_line = 61;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.name) ? "" : pug_interp));
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E";
;pug_debug_line = 62;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 62;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.table_name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.proc_name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.typeDesc().join(", ")) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.tgdeferrable ? "Yes" : "No") ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "editTrigger('" + trigger.name + "')", true, false)) + "\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Edit\u003C\u002Fa\u003E";
;pug_debug_line = 68;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (null == (pug_interp = "&nbsp;") ? "" : pug_interp);
;pug_debug_line = 69;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "removeTrigger('" + trigger.name + "')", true, false)) + "\u003E";
;pug_debug_line = 69;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index1 in $$obj) {
      $$l++;
      var trigger = $$obj[pug_index1];
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 56;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
if (trigger.constraint_name) {
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Cstrong title=\"Constraint\"\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "C\u003C\u002Fstrong\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (null == (pug_interp = "&nbsp;") ? "" : pug_interp);
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.constraint_name) ? "" : pug_interp));
}
else {
;pug_debug_line = 61;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.name) ? "" : pug_interp));
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E";
;pug_debug_line = 62;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 62;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.table_name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.proc_name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.typeDesc().join(", ")) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = trigger.tgdeferrable ? "Yes" : "No") ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "editTrigger('" + trigger.name + "')", true, false)) + "\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Edit\u003C\u002Fa\u003E";
;pug_debug_line = 68;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + (null == (pug_interp = "&nbsp;") ? "" : pug_interp);
;pug_debug_line = 69;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "removeTrigger('" + trigger.name + "')", true, false)) + "\u003E";
;pug_debug_line = 69;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 71;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
pug_html = pug_html + "\n\u003Cfooter\u003E";
;pug_debug_line = 72;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fprocedures_tab.jade";
//button.native-look(exec="addColumnForm") Create Trigger
pug_html = pug_html + "\n\u003C\u002Ffooter\u003E";
    }.call(this, "procs" in locals_for_with ?
        locals_for_with.procs :
        typeof procs !== 'undefined' ? procs : undefined, "triggers" in locals_for_with ?
        locals_for_with.triggers :
        typeof triggers !== 'undefined' ? triggers : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["procedures_tab"].content = "h4 Procedures\n\n.rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th name\n          th return type\n          th arguments\n          th language\n          th extension\n          th\n      tbody\n        each proc in procs\n          tr\n            td\n              strong= proc.name\n            td= proc.return_type\n            td\n              span.proc-arg-list= proc.arg_list\n            td= proc.language\n            td= proc.extension\n            td\n              if proc.language != \"c\" && proc.language != 'internal'\n                a(exec=\"editProc('\" + proc.oid + \"', '\" + proc.name + \"')\") Edit\n                != \"&nbsp;\"\n                a(exec=\"procDefinition('\" + proc.oid + \"', '\" + proc.name + \"')\") Source\n                != \"&nbsp;\"\n              a(exec=\"removeProc('\" + proc.oid + \"', '\" + proc.name + \"')\") Delete\n\nfooter\n  - //button.native-look(exec=\"addColumnForm\") Create Procedure\n  - //button.native-look(exec=\"addColumnForm\") Create Trigger\n  button.native-look(exec=\"listLanguages\") List Languages\n\nh4 Triggers And Constraints\n\n.rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th Name\n          th Table\n          th Procedure\n          th Event\n          th(title=\"Deferrable\") Deferr.\n          th\n      tbody\n        each trigger in triggers\n          tr\n            td\n              if trigger.constraint_name\n                strong(title=\"Constraint\") C\n                != \"&nbsp;\"\n                = trigger.constraint_name\n              else\n                = trigger.name\n            td= trigger.table_name\n            td= trigger.proc_name\n            td= trigger.typeDesc().join(\", \")\n            td= trigger.tgdeferrable ? \"Yes\" : \"No\"\n            td\n              a(exec=\"editTrigger('\" + trigger.name + \"')\") Edit\n              != \"&nbsp;\"\n              a(exec=\"removeTrigger('\" + trigger.name + \"')\") Delete\n\nfooter\n  - //button.native-look(exec=\"addColumnForm\") Create Trigger\n";
exports["query_tab"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade":".query-workspace\n  .query-main-panel\n    .editing\n      .query-bubbles-container\n      textarea.editor\n    .middlebar\n      .resizer\n      .middlebar-content\n        .left-actions\n          button.native-look(exec=\"runQuery\" title=\"Cmd+R\") Run Query\n          button.native-look(exec=\"showHistory\") See History\n          button.native-look.is-hidden.cleanButton(exec=\"cleanButtonClick\" title=\"Clear results below\") Clear\n          button.native-look.is-hidden.copyButton(exec=\"copyResultsMenu\" title=\"Copy query results\") Copy ▾\n          button.native-look.is-hidden.saveButton(exec=\"saveQueryResult\" title=\"Save Result as CSV file\") Save as CSV\n        .right-actions\n          .layout-switcher\n            button.native-look.layout-btn.layout-split.active(exec=\"setLayout('split')\" title=\"Split View (Editor & Results)\")\n              svg(width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\")\n                rect(x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\")\n                line(x1=\"2\" y1=\"8\" x2=\"14\" y2=\"8\")\n            button.native-look.layout-btn.layout-editor(exec=\"setLayout('editor')\" title=\"Full Editor (Toolbar at bottom)\")\n              svg(width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\")\n                rect(x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\")\n                line(x1=\"2\" y1=\"10.5\" x2=\"14\" y2=\"10.5\")\n            button.native-look.layout-btn.layout-results(exec=\"setLayout('results')\" title=\"Full Results (Toolbar at top)\")\n              svg(width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\")\n                rect(x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\")\n                line(x1=\"2\" y1=\"5.5\" x2=\"14\" y2=\"5.5\")\n          button.native-look.ai-toggle-btn(exec=\"toggleAiPanel\" title=\"Toggle AI Assistant (Cmd+K)\")\n            svg(width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\")\n              rect(x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\")\n              line(x1=\"10\" y1=\"2.5\" x2=\"10\" y2=\"13.5\")\n            span AI\n    .result\n      .rescol-wrapper\n        .rescol-header-wrapper\n        .rescol-content-wrapper\n          table\n      .status\n  .query-ai-panel.is-hidden\n    .ai-panel-resizer(title=\"Drag to resize AI panel\")\n    .ai-panel-header\n      .ai-mode-switcher\n        button.ai-mode-btn.active(exec=\"setAiMode('sql')\") SQL\n        button.ai-mode-btn(exec=\"setAiMode('agent')\") Analyst\n      .ai-header-controls\n        button.ai-clear-btn(exec=\"clearAiChatHistory\" title=\"Clear Chat History\")\n          svg(width=\"12\" height=\"12\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\")\n            path(d=\"M3 4h10M6 4V2.5A1.5 1.5 0 0 1 7.5 1h1A1.5 1.5 0 0 1 10 2.5V4M5 4v9.5A1.5 1.5 0 0 0 6.5 15h3a1.5 1.5 0 0 0 1.5-1.5V4\")\n        button.ai-provider-pill(exec=\"openAiSettings\" title=\"Configure AI Provider & Model\")\n          span.ai-provider-name AI\n          span.arrow-down ▾\n        button.ai-close-btn(exec=\"toggleAiPanel\" title=\"Close AI Panel\") ×\n    .ai-panel-body\n      .ai-body-content\n        .ai-empty-state\n          p.ai-hint Ask AI to write, optimize, or explain PostgreSQL queries, or run multi-step schema and data analysis.\n    .ai-panel-footer\n      .ai-footer-options\n        label.ai-auto-run-label\n          input.ai-auto-run-selects(type=\"checkbox\" checked=true)\n          span Auto-run read-only SELECTs\n        label.ai-include-results-label(title=\"Share columns and up to 30 rows of the current query result grid with AI\")\n          input.ai-include-results(type=\"checkbox\")\n          span Include query results\n      .ai-input-bar\n        input.ai-prompt-input(type=\"text\" placeholder=\"Ask AI or run analysis...\")\n        button.ai-send-btn(exec=\"sendAiPrompt\") Send\n"};
var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"query-workspace\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"query-main-panel\"\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"editing\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"query-bubbles-container\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Ctextarea class=\"editor\"\u003E\u003C\u002Ftextarea\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"middlebar\"\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"resizer\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"middlebar-content\"\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"left-actions\"\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"native-look\" exec=\"runQuery\" title=\"Cmd+R\"\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "Run Query\u003C\u002Fbutton\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"native-look\" exec=\"showHistory\"\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "See History\u003C\u002Fbutton\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"native-look is-hidden cleanButton\" exec=\"cleanButtonClick\" title=\"Clear results below\"\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "Clear\u003C\u002Fbutton\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"native-look is-hidden copyButton\" exec=\"copyResultsMenu\" title=\"Copy query results\"\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "Copy ▾\u003C\u002Fbutton\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"native-look is-hidden saveButton\" exec=\"saveQueryResult\" title=\"Save Result as CSV file\"\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "Save as CSV\u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"right-actions\"\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Cdiv class=\"layout-switcher\"\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"native-look layout-btn layout-split active\" exec=\"setLayout('split')\" title=\"Split View (Editor &amp; Results)\"\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n              \u003Csvg width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n                \u003Crect x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\"\u003E\u003C\u002Frect\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n                \u003Cline x1=\"2\" y1=\"8\" x2=\"14\" y2=\"8\"\u003E\u003C\u002Fline\u003E\n              \u003C\u002Fsvg\u003E\n            \u003C\u002Fbutton\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"native-look layout-btn layout-editor\" exec=\"setLayout('editor')\" title=\"Full Editor (Toolbar at bottom)\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n              \u003Csvg width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n                \u003Crect x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\"\u003E\u003C\u002Frect\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n                \u003Cline x1=\"2\" y1=\"10.5\" x2=\"14\" y2=\"10.5\"\u003E\u003C\u002Fline\u003E\n              \u003C\u002Fsvg\u003E\n            \u003C\u002Fbutton\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n            \u003Cbutton class=\"native-look layout-btn layout-results\" exec=\"setLayout('results')\" title=\"Full Results (Toolbar at top)\"\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n              \u003Csvg width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n                \u003Crect x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\"\u003E\u003C\u002Frect\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n                \u003Cline x1=\"2\" y1=\"5.5\" x2=\"14\" y2=\"5.5\"\u003E\u003C\u002Fline\u003E\n              \u003C\u002Fsvg\u003E\n            \u003C\u002Fbutton\u003E\n          \u003C\u002Fdiv\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Cbutton class=\"native-look ai-toggle-btn\" exec=\"toggleAiPanel\" title=\"Toggle AI Assistant (Cmd+K)\"\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n            \u003Csvg width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n              \u003Crect x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\"\u003E\u003C\u002Frect\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n              \u003Cline x1=\"10\" y1=\"2.5\" x2=\"10\" y2=\"13.5\"\u003E\u003C\u002Fline\u003E\n            \u003C\u002Fsvg\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "AI\u003C\u002Fspan\u003E\n          \u003C\u002Fbutton\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"result\"\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"rescol-wrapper\"\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 37;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Ctable\u003E\u003C\u002Ftable\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"status\"\u003E\u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"query-ai-panel is-hidden\"\u003E";
;pug_debug_line = 41;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"ai-panel-resizer\" title=\"Drag to resize AI panel\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"ai-panel-header\"\u003E";
;pug_debug_line = 43;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-mode-switcher\"\u003E";
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"ai-mode-btn active\" exec=\"setAiMode('sql')\"\u003E";
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "SQL\u003C\u002Fbutton\u003E";
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"ai-mode-btn\" exec=\"setAiMode('agent')\"\u003E";
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "Analyst\u003C\u002Fbutton\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-header-controls\"\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"ai-clear-btn\" exec=\"clearAiChatHistory\" title=\"Clear Chat History\"\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Csvg width=\"12\" height=\"12\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n            \u003Cpath d=\"M3 4h10M6 4V2.5A1.5 1.5 0 0 1 7.5 1h1A1.5 1.5 0 0 1 10 2.5V4M5 4v9.5A1.5 1.5 0 0 0 6.5 15h3a1.5 1.5 0 0 0 1.5-1.5V4\"\u003E\u003C\u002Fpath\u003E\n          \u003C\u002Fsvg\u003E\n        \u003C\u002Fbutton\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"ai-provider-pill\" exec=\"openAiSettings\" title=\"Configure AI Provider &amp; Model\"\u003E";
;pug_debug_line = 51;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"ai-provider-name\"\u003E";
;pug_debug_line = 51;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "AI\u003C\u002Fspan\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"arrow-down\"\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "▾\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"ai-close-btn\" exec=\"toggleAiPanel\" title=\"Close AI Panel\"\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "×\u003C\u002Fbutton\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"ai-panel-body\"\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-body-content\"\u003E";
;pug_debug_line = 56;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cdiv class=\"ai-empty-state\"\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Cp class=\"ai-hint\"\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "Ask AI to write, optimize, or explain PostgreSQL queries, or run multi-step schema and data analysis.\u003C\u002Fp\u003E\n        \u003C\u002Fdiv\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n    \u003Cdiv class=\"ai-panel-footer\"\u003E";
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-footer-options\"\u003E";
;pug_debug_line = 60;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Clabel class=\"ai-auto-run-label\"\u003E";
;pug_debug_line = 61;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Cinput class=\"ai-auto-run-selects\" type=\"checkbox\" checked=\"checked\"\u002F\u003E";
;pug_debug_line = 62;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 62;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "Auto-run read-only SELECTs\u003C\u002Fspan\u003E\n        \u003C\u002Flabel\u003E";
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Clabel class=\"ai-include-results-label\" title=\"Share columns and up to 30 rows of the current query result grid with AI\"\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n          \u003Cinput class=\"ai-include-results\" type=\"checkbox\"\u002F\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\u003Cspan\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "Include query results\u003C\u002Fspan\u003E\n        \u003C\u002Flabel\u003E\n      \u003C\u002Fdiv\u003E";
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n      \u003Cdiv class=\"ai-input-bar\"\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cinput class=\"ai-prompt-input\" type=\"text\" placeholder=\"Ask AI or run analysis...\"\u002F\u003E";
;pug_debug_line = 68;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "\n        \u003Cbutton class=\"ai-send-btn\" exec=\"sendAiPrompt\"\u003E";
;pug_debug_line = 68;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fquery_tab.jade";
pug_html = pug_html + "Send\u003C\u002Fbutton\u003E\n      \u003C\u002Fdiv\u003E\n    \u003C\u002Fdiv\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["query_tab"].content = ".query-workspace\n  .query-main-panel\n    .editing\n      .query-bubbles-container\n      textarea.editor\n    .middlebar\n      .resizer\n      .middlebar-content\n        .left-actions\n          button.native-look(exec=\"runQuery\" title=\"Cmd+R\") Run Query\n          button.native-look(exec=\"showHistory\") See History\n          button.native-look.is-hidden.cleanButton(exec=\"cleanButtonClick\" title=\"Clear results below\") Clear\n          button.native-look.is-hidden.copyButton(exec=\"copyResultsMenu\" title=\"Copy query results\") Copy ▾\n          button.native-look.is-hidden.saveButton(exec=\"saveQueryResult\" title=\"Save Result as CSV file\") Save as CSV\n        .right-actions\n          .layout-switcher\n            button.native-look.layout-btn.layout-split.active(exec=\"setLayout('split')\" title=\"Split View (Editor & Results)\")\n              svg(width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\")\n                rect(x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\")\n                line(x1=\"2\" y1=\"8\" x2=\"14\" y2=\"8\")\n            button.native-look.layout-btn.layout-editor(exec=\"setLayout('editor')\" title=\"Full Editor (Toolbar at bottom)\")\n              svg(width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\")\n                rect(x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\")\n                line(x1=\"2\" y1=\"10.5\" x2=\"14\" y2=\"10.5\")\n            button.native-look.layout-btn.layout-results(exec=\"setLayout('results')\" title=\"Full Results (Toolbar at top)\")\n              svg(width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\")\n                rect(x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\")\n                line(x1=\"2\" y1=\"5.5\" x2=\"14\" y2=\"5.5\")\n          button.native-look.ai-toggle-btn(exec=\"toggleAiPanel\" title=\"Toggle AI Assistant (Cmd+K)\")\n            svg(width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\")\n              rect(x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\")\n              line(x1=\"10\" y1=\"2.5\" x2=\"10\" y2=\"13.5\")\n            span AI\n    .result\n      .rescol-wrapper\n        .rescol-header-wrapper\n        .rescol-content-wrapper\n          table\n      .status\n  .query-ai-panel.is-hidden\n    .ai-panel-resizer(title=\"Drag to resize AI panel\")\n    .ai-panel-header\n      .ai-mode-switcher\n        button.ai-mode-btn.active(exec=\"setAiMode('sql')\") SQL\n        button.ai-mode-btn(exec=\"setAiMode('agent')\") Analyst\n      .ai-header-controls\n        button.ai-clear-btn(exec=\"clearAiChatHistory\" title=\"Clear Chat History\")\n          svg(width=\"12\" height=\"12\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\")\n            path(d=\"M3 4h10M6 4V2.5A1.5 1.5 0 0 1 7.5 1h1A1.5 1.5 0 0 1 10 2.5V4M5 4v9.5A1.5 1.5 0 0 0 6.5 15h3a1.5 1.5 0 0 0 1.5-1.5V4\")\n        button.ai-provider-pill(exec=\"openAiSettings\" title=\"Configure AI Provider & Model\")\n          span.ai-provider-name AI\n          span.arrow-down ▾\n        button.ai-close-btn(exec=\"toggleAiPanel\" title=\"Close AI Panel\") ×\n    .ai-panel-body\n      .ai-body-content\n        .ai-empty-state\n          p.ai-hint Ask AI to write, optimize, or explain PostgreSQL queries, or run multi-step schema and data analysis.\n    .ai-panel-footer\n      .ai-footer-options\n        label.ai-auto-run-label\n          input.ai-auto-run-selects(type=\"checkbox\" checked=true)\n          span Auto-run read-only SELECTs\n        label.ai-include-results-label(title=\"Share columns and up to 30 rows of the current query result grid with AI\")\n          input.ai-include-results(type=\"checkbox\")\n          span Include query results\n      .ai-input-bar\n        input.ai-prompt-input(type=\"text\" placeholder=\"Ask AI or run analysis...\")\n        button.ai-send-btn(exec=\"sendAiPrompt\") Send\n";
exports["sequence_structure_tab"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade":"h4 Sequence\n\ntable.object-details-table\n  tr\n    td Data Type:\n    td= sequence.data_type\n  tr\n    td Current Value:\n    td= sequence.start_value\n  tr\n    td Minimum:\n    td= sequence.minimum_value\n  tr\n    td Maximum:\n    td= sequence.maximum_value\n  tr\n    td Increment By:\n    td= sequence.increment\n  tr\n    td Cycle:\n    td= sequence.cycle_option\n  if sequence.dep_table\n    tr\n      td Owned By Column:\n      td= `${sequence.dep_table}.${sequence.dep_column}`\n  if sequence.dep_def_value && `${sequence.dep_def_value}`.includes(sequence.sequence_name)\n    tr\n      td Owner Default Value:\n      td= sequence.dep_def_value\n"};
;
    var locals_for_with = (locals || {});
    
    (function (sequence) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n\u003Ch4\u003E";
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "Sequence\u003C\u002Fh4\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n\u003Ctable class=\"object-details-table\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "Data Type:\u003C\u002Ftd\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sequence.data_type) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "Current Value:\u003C\u002Ftd\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sequence.start_value) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "Minimum:\u003C\u002Ftd\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sequence.minimum_value) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "Maximum:\u003C\u002Ftd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sequence.maximum_value) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "Increment By:\u003C\u002Ftd\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sequence.increment) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "Cycle:\u003C\u002Ftd\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sequence.cycle_option) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
if (sequence.dep_table) {
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "Owned By Column:\u003C\u002Ftd\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = `${sequence.dep_table}.${sequence.dep_column}`) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
}
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
if (sequence.dep_def_value && `${sequence.dep_def_value}`.includes(sequence.sequence_name)) {
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n  \u003Ctr\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "Owner Default Value:\u003C\u002Ftd\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + "\n    \u003Ctd\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsequence_structure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = sequence.dep_def_value) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\n  \u003C\u002Ftr\u003E";
}
pug_html = pug_html + "\n\u003C\u002Ftable\u003E";
    }.call(this, "sequence" in locals_for_with ?
        locals_for_with.sequence :
        typeof sequence !== 'undefined' ? sequence : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["sequence_structure_tab"].content = "h4 Sequence\n\ntable.object-details-table\n  tr\n    td Data Type:\n    td= sequence.data_type\n  tr\n    td Current Value:\n    td= sequence.start_value\n  tr\n    td Minimum:\n    td= sequence.minimum_value\n  tr\n    td Maximum:\n    td= sequence.maximum_value\n  tr\n    td Increment By:\n    td= sequence.increment\n  tr\n    td Cycle:\n    td= sequence.cycle_option\n  if sequence.dep_table\n    tr\n      td Owned By Column:\n      td= `${sequence.dep_table}.${sequence.dep_column}`\n  if sequence.dep_def_value && `${sequence.dep_def_value}`.includes(sequence.sequence_name)\n    tr\n      td Owner Default Value:\n      td= sequence.dep_def_value\n";
exports["snippet_preview"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippet_preview.jade":".preview-content\n  p= snippet.description\n\n  code.result.pgsql= snippet.sql\n\n  button(exec=\"insert\") Insert to Editor\n"};
;
    var locals_for_with = (locals || {});
    
    (function (snippet) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippet_preview.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"preview-content\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippet_preview.jade";
pug_html = pug_html + "\n  \u003Cp\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippet_preview.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = snippet.description) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippet_preview.jade";
pug_html = pug_html + "\u003Ccode class=\"result pgsql\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippet_preview.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = snippet.sql) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippet_preview.jade";
pug_html = pug_html + "\n  \u003Cbutton exec=\"insert\"\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippet_preview.jade";
pug_html = pug_html + "Insert to Editor\u003C\u002Fbutton\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "snippet" in locals_for_with ?
        locals_for_with.snippet :
        typeof snippet !== 'undefined' ? snippet : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["snippet_preview"].content = ".preview-content\n  p= snippet.description\n\n  code.result.pgsql= snippet.sql\n\n  button(exec=\"insert\") Insert to Editor\n";
exports["snippets"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippets.jade":".snippets-window\n  ul\n    each snippet, name in snippets\n      li(snippet=name)= name\n  .preview\n  footer\n"};
;
    var locals_for_with = (locals || {});
    
    (function (snippets) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippets.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"snippets-window\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippets.jade";
pug_html = pug_html + "\n  \u003Cul\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippets.jade";
// iterate snippets
;(function(){
  var $$obj = snippets;
  if ('number' == typeof $$obj.length) {
      for (var name = 0, $$l = $$obj.length; name < $$l; name++) {
        var snippet = $$obj[name];
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippets.jade";
pug_html = pug_html + "\n    \u003Cli" + (pug.attr("snippet", name, true, false)) + "\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippets.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = name) ? "" : pug_interp)) + "\u003C\u002Fli\u003E";
      }
  } else {
    var $$l = 0;
    for (var name in $$obj) {
      $$l++;
      var snippet = $$obj[name];
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippets.jade";
pug_html = pug_html + "\n    \u003Cli" + (pug.attr("snippet", name, true, false)) + "\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippets.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = name) ? "" : pug_interp)) + "\u003C\u002Fli\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n  \u003C\u002Ful\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippets.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"preview\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fsnippets.jade";
pug_html = pug_html + "\n  \u003Cfooter\u003E\u003C\u002Ffooter\u003E\n\u003C\u002Fdiv\u003E";
    }.call(this, "snippets" in locals_for_with ?
        locals_for_with.snippets :
        typeof snippets !== 'undefined' ? snippets : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["snippets"].content = ".snippets-window\n  ul\n    each snippet, name in snippets\n      li(snippet=name)= name\n  .preview\n  footer\n";
exports["structure_tab"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade":".rescol-wrapper.with-borders.columns-list-table\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th column\n          th type\n          th max length\n          th default\n          th primary key\n          th null\n          th\n      tbody\n        each column in columns || []\n          tr\n            td= column.column_name\n            td(title = column_type_label(column))= column_type_label(column, true)\n            td= column.character_maximum_length\n            td= ('' + column.column_default).match(\u002F^nextval\u002F) ? 'auto increment' : column.column_default\n            td= column.is_primary_key ? 'yes' : ''\n            td= column.is_nullable == 'YES' || column.is_nullable == true ? 'yes' : 'no'\n            td\n              if !isReadOnly\n                a(exec=\"editColumn('\" + column.column_name + \"')\") Edit\n                != \"&nbsp;\"\n                a(exec=\"deleteColumn('\" + column.column_name + \"')\") Delete\n        else\n          if !columns\n            tr\n              td(colspan=7)\n                = \"Error accured while getting table info\"\n                if columnsError\n                  br\n                  pre\n                    code= columnsError.message\n\nfooter\n  if !isMatView && !isReadOnly\n    button.native-look(exec=\"addColumnForm\") Add Column\n\nh4 Indexes\n\n.rescol-wrapper.with-borders.indexes-list-table\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th name\n          th p. key\n          th uniq\n          th columns\n          th type\n          th size\n          th\n      tbody\n        each index in indexes || []\n          tr\n            td\n              = index.relname\n              if !index.indisvalid\n                span.tag.error(title=\"This usually means that error happen while creating index with 'CONCURRENTLY'\") invalid\n            td= index.indisprimary ? 'Yes' : 'No'\n            td= index.indisunique ? 'Yes' : 'No'\n            td= index.columns().join(\", \")\n            td= getIndexType(index.pg_get_indexdef)\n            td= index.index_size\n            td\n              if !isReadOnly\n                a(exec=\"deleteIndex('\" + index.relname + \"')\") Delete\n        else\n          if !indexes\n            tr\n              td(colspan=6)\n                = \"Error accured while getting table indexes \"\n                if indexesError\n                  br\n                  pre\n                    code= indexesError.message\n\nfooter\n  if !isReadOnly\n    button.native-look(exec=\"addIndexForm\") Add Index\n\nif constraints.length \u003E 0\n  h4 Constraints\n  .rescol-wrapper.with-borders.indexes-list-table\n    .rescol-header-wrapper\n    .rescol-content-wrapper\n      table\n        thead\n          tr\n            th name\n            th source\n            th\n        tbody\n          each constraint in constraints\n            tr\n              td= constraint.conname\n              td= constraint.pretty_source\n              td\n                if !isReadOnly\n                  a(exec=\"deleteConstraint('\" + constraint.conname + \"')\") Delete\n"};
;
    var locals_for_with = (locals || {});
    
    (function (column_type_label, columns, columnsError, constraints, getIndexType, indexes, indexesError, isMatView, isReadOnly) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper with-borders columns-list-table\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "column\u003C\u002Fth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "type\u003C\u002Fth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "max length\u003C\u002Fth\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "default\u003C\u002Fth\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "primary key\u003C\u002Fth\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "null\u003C\u002Fth\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E\u003C\u002Fth\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
// iterate columns || []
;(function(){
  var $$obj = columns || [];
  if ('number' == typeof $$obj.length) {
    if ($$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var column = $$obj[pug_index0];
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.column_name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd" + (pug.attr("title", column_type_label(column), true, false)) + "\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column_type_label(column, true)) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.character_maximum_length) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = ('' + column.column_default).match(/^nextval/) ? 'auto increment' : column.column_default) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.is_primary_key ? 'yes' : '') ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.is_nullable == 'YES' || column.is_nullable == true ? 'yes' : 'no') ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!isReadOnly) {
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "editColumn('" + column.column_name + "')", true, false)) + "\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Edit\u003C\u002Fa\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (null == (pug_interp = "&nbsp;") ? "" : pug_interp);
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "deleteColumn('" + column.column_name + "')", true, false)) + "\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
      }
    } else {
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!columns) {
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd colspan=\"7\"\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Error accured while getting table info") ? "" : pug_interp));
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (columnsError) {
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n            \u003Cpre\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ccode\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = columnsError.message) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\u003C\u002Fpre\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
}
    }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var column = $$obj[pug_index0];
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.column_name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd" + (pug.attr("title", column_type_label(column), true, false)) + "\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column_type_label(column, true)) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.character_maximum_length) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 20;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = ('' + column.column_default).match(/^nextval/) ? 'auto increment' : column.column_default) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.is_primary_key ? 'yes' : '') ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = column.is_nullable == 'YES' || column.is_nullable == true ? 'yes' : 'no') ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!isReadOnly) {
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "editColumn('" + column.column_name + "')", true, false)) + "\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Edit\u003C\u002Fa\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (null == (pug_interp = "&nbsp;") ? "" : pug_interp);
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "deleteColumn('" + column.column_name + "')", true, false)) + "\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
    }
    if ($$l === 0) {
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!columns) {
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 31;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd colspan=\"7\"\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Error accured while getting table info") ? "" : pug_interp));
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (columnsError) {
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 35;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n            \u003Cpre\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ccode\u003E";
;pug_debug_line = 36;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = columnsError.message) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\u003C\u002Fpre\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 38;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n\u003Cfooter\u003E";
;pug_debug_line = 39;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!isMatView && !isReadOnly) {
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"native-look\" exec=\"addColumnForm\"\u003E";
;pug_debug_line = 40;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Add Column\u003C\u002Fbutton\u003E";
}
pug_html = pug_html + "\n\u003C\u002Ffooter\u003E";
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n\u003Ch4\u003E";
;pug_debug_line = 42;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Indexes\u003C\u002Fh4\u003E";
;pug_debug_line = 44;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper with-borders indexes-list-table\"\u003E";
;pug_debug_line = 45;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 46;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 47;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 48;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 49;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 50;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "name\u003C\u002Fth\u003E";
;pug_debug_line = 51;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 51;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "p. key\u003C\u002Fth\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 52;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "uniq\u003C\u002Fth\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 53;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "columns\u003C\u002Fth\u003E";
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 54;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "type\u003C\u002Fth\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 55;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "size\u003C\u002Fth\u003E";
;pug_debug_line = 56;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E\u003C\u002Fth\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 57;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 58;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
// iterate indexes || []
;(function(){
  var $$obj = indexes || [];
  if ('number' == typeof $$obj.length) {
    if ($$obj.length) {
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var index = $$obj[pug_index1];
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 60;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 61;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = index.relname) ? "" : pug_interp));
;pug_debug_line = 62;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!index.indisvalid) {
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"tag error\" title=\"This usually means that error happen while creating index with 'CONCURRENTLY'\"\u003E";
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "invalid\u003C\u002Fspan\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = index.indisprimary ? 'Yes' : 'No') ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = index.indisunique ? 'Yes' : 'No') ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = index.columns().join(", ")) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = getIndexType(index.pg_get_indexdef)) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 68;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 68;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = index.index_size) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 69;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 70;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!isReadOnly) {
;pug_debug_line = 71;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "deleteIndex('" + index.relname + "')", true, false)) + "\u003E";
;pug_debug_line = 71;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
      }
    } else {
;pug_debug_line = 73;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!indexes) {
;pug_debug_line = 74;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 75;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd colspan=\"6\"\u003E";
;pug_debug_line = 76;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Error accured while getting table indexes ") ? "" : pug_interp));
;pug_debug_line = 77;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (indexesError) {
;pug_debug_line = 78;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 79;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n            \u003Cpre\u003E";
;pug_debug_line = 80;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ccode\u003E";
;pug_debug_line = 80;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = indexesError.message) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\u003C\u002Fpre\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
}
    }
  } else {
    var $$l = 0;
    for (var pug_index1 in $$obj) {
      $$l++;
      var index = $$obj[pug_index1];
;pug_debug_line = 59;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 60;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 61;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = index.relname) ? "" : pug_interp));
;pug_debug_line = 62;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!index.indisvalid) {
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Cspan class=\"tag error\" title=\"This usually means that error happen while creating index with 'CONCURRENTLY'\"\u003E";
;pug_debug_line = 63;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "invalid\u003C\u002Fspan\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 64;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = index.indisprimary ? 'Yes' : 'No') ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 65;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = index.indisunique ? 'Yes' : 'No') ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 66;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = index.columns().join(", ")) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 67;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = getIndexType(index.pg_get_indexdef)) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 68;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 68;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = index.index_size) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 69;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 70;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!isReadOnly) {
;pug_debug_line = 71;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "deleteIndex('" + index.relname + "')", true, false)) + "\u003E";
;pug_debug_line = 71;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
    }
    if ($$l === 0) {
;pug_debug_line = 73;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!indexes) {
;pug_debug_line = 74;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 75;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd colspan=\"6\"\u003E";
;pug_debug_line = 76;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = "Error accured while getting table indexes ") ? "" : pug_interp));
;pug_debug_line = 77;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (indexesError) {
;pug_debug_line = 78;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 79;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n            \u003Cpre\u003E";
;pug_debug_line = 80;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ccode\u003E";
;pug_debug_line = 80;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = indexesError.message) ? "" : pug_interp)) + "\u003C\u002Fcode\u003E\u003C\u002Fpre\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 82;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n\u003Cfooter\u003E";
;pug_debug_line = 83;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!isReadOnly) {
;pug_debug_line = 84;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"native-look\" exec=\"addIndexForm\"\u003E";
;pug_debug_line = 84;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Add Index\u003C\u002Fbutton\u003E";
}
pug_html = pug_html + "\n\u003C\u002Ffooter\u003E";
;pug_debug_line = 86;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (constraints.length > 0) {
;pug_debug_line = 87;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n\u003Ch4\u003E";
;pug_debug_line = 87;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Constraints\u003C\u002Fh4\u003E";
;pug_debug_line = 88;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper with-borders indexes-list-table\"\u003E";
;pug_debug_line = 89;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 90;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 91;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 92;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 93;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 94;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 94;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "name\u003C\u002Fth\u003E";
;pug_debug_line = 95;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 95;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "source\u003C\u002Fth\u003E";
;pug_debug_line = 96;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E\u003C\u002Fth\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 97;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 98;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
// iterate constraints
;(function(){
  var $$obj = constraints;
  if ('number' == typeof $$obj.length) {
      for (var pug_index2 = 0, $$l = $$obj.length; pug_index2 < $$l; pug_index2++) {
        var constraint = $$obj[pug_index2];
;pug_debug_line = 99;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 100;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 100;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = constraint.conname) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 101;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 101;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = constraint.pretty_source) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 102;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 103;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!isReadOnly) {
;pug_debug_line = 104;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "deleteConstraint('" + constraint.conname + "')", true, false)) + "\u003E";
;pug_debug_line = 104;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index2 in $$obj) {
      $$l++;
      var constraint = $$obj[pug_index2];
;pug_debug_line = 99;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 100;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 100;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = constraint.conname) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 101;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 101;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = constraint.pretty_source) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 102;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 103;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
if (!isReadOnly) {
;pug_debug_line = 104;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "deleteConstraint('" + constraint.conname + "')", true, false)) + "\u003E";
;pug_debug_line = 104;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fstructure_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
}
    }.call(this, "column_type_label" in locals_for_with ?
        locals_for_with.column_type_label :
        typeof column_type_label !== 'undefined' ? column_type_label : undefined, "columns" in locals_for_with ?
        locals_for_with.columns :
        typeof columns !== 'undefined' ? columns : undefined, "columnsError" in locals_for_with ?
        locals_for_with.columnsError :
        typeof columnsError !== 'undefined' ? columnsError : undefined, "constraints" in locals_for_with ?
        locals_for_with.constraints :
        typeof constraints !== 'undefined' ? constraints : undefined, "getIndexType" in locals_for_with ?
        locals_for_with.getIndexType :
        typeof getIndexType !== 'undefined' ? getIndexType : undefined, "indexes" in locals_for_with ?
        locals_for_with.indexes :
        typeof indexes !== 'undefined' ? indexes : undefined, "indexesError" in locals_for_with ?
        locals_for_with.indexesError :
        typeof indexesError !== 'undefined' ? indexesError : undefined, "isMatView" in locals_for_with ?
        locals_for_with.isMatView :
        typeof isMatView !== 'undefined' ? isMatView : undefined, "isReadOnly" in locals_for_with ?
        locals_for_with.isReadOnly :
        typeof isReadOnly !== 'undefined' ? isReadOnly : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["structure_tab"].content = ".rescol-wrapper.with-borders.columns-list-table\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th column\n          th type\n          th max length\n          th default\n          th primary key\n          th null\n          th\n      tbody\n        each column in columns || []\n          tr\n            td= column.column_name\n            td(title = column_type_label(column))= column_type_label(column, true)\n            td= column.character_maximum_length\n            td= ('' + column.column_default).match(/^nextval/) ? 'auto increment' : column.column_default\n            td= column.is_primary_key ? 'yes' : ''\n            td= column.is_nullable == 'YES' || column.is_nullable == true ? 'yes' : 'no'\n            td\n              if !isReadOnly\n                a(exec=\"editColumn('\" + column.column_name + \"')\") Edit\n                != \"&nbsp;\"\n                a(exec=\"deleteColumn('\" + column.column_name + \"')\") Delete\n        else\n          if !columns\n            tr\n              td(colspan=7)\n                = \"Error accured while getting table info\"\n                if columnsError\n                  br\n                  pre\n                    code= columnsError.message\n\nfooter\n  if !isMatView && !isReadOnly\n    button.native-look(exec=\"addColumnForm\") Add Column\n\nh4 Indexes\n\n.rescol-wrapper.with-borders.indexes-list-table\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th name\n          th p. key\n          th uniq\n          th columns\n          th type\n          th size\n          th\n      tbody\n        each index in indexes || []\n          tr\n            td\n              = index.relname\n              if !index.indisvalid\n                span.tag.error(title=\"This usually means that error happen while creating index with 'CONCURRENTLY'\") invalid\n            td= index.indisprimary ? 'Yes' : 'No'\n            td= index.indisunique ? 'Yes' : 'No'\n            td= index.columns().join(\", \")\n            td= getIndexType(index.pg_get_indexdef)\n            td= index.index_size\n            td\n              if !isReadOnly\n                a(exec=\"deleteIndex('\" + index.relname + \"')\") Delete\n        else\n          if !indexes\n            tr\n              td(colspan=6)\n                = \"Error accured while getting table indexes \"\n                if indexesError\n                  br\n                  pre\n                    code= indexesError.message\n\nfooter\n  if !isReadOnly\n    button.native-look(exec=\"addIndexForm\") Add Index\n\nif constraints.length > 0\n  h4 Constraints\n  .rescol-wrapper.with-borders.indexes-list-table\n    .rescol-header-wrapper\n    .rescol-content-wrapper\n      table\n        thead\n          tr\n            th name\n            th source\n            th\n        tbody\n          each constraint in constraints\n            tr\n              td= constraint.conname\n              td= constraint.pretty_source\n              td\n                if !isReadOnly\n                  a(exec=\"deleteConstraint('\" + constraint.conname + \"')\") Delete\n";
exports["users_tab"] = function template(pug, locals) {var pug_html = "", pug_mixins = {}, pug_interp;var pug_debug_filename, pug_debug_line;try {var pug_debug_sources = {"\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade":".rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th Role name\n          th List of roles\n          th Member of\n          th(style=\"max-width: 250px\") Owned Databases\n          th\n      tbody\n        each user in rows\n          tr\n            td\n              if currentUser == user.rolname\n                strong= user.rolname\n                br\n                small (current user)\n              else\n                = user.rolname\n            td(style=\"max-width: 180px\")= user.roles.join(', ')\n            td.memberof-value= user.memberof\n            td(style=\"max-width: 250px\")= user.owned_dbs\n            td\n              a(exec=\"editUser('\" + user.rolname + \"')\") Edit\n              = \" \"\n              a(exec=\"deleteUser('\" + user.rolname + \"')\") Delete\n              = \" \"\n              a(exec=\"getGrants('\" + user.rolname + \"')\") Grants\n\nfooter\n  button.native-look.createUserBtn(exec=\"newUserDialog\") Create new user\n  \u002F\u002Fbutton.native-look.createRoleBtn(exec=\"newRole\") Create new role"};
;
    var locals_for_with = (locals || {});
    
    (function (currentUser, rows) {
      var pug_indent = [];
;pug_debug_line = 1;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n\u003Cdiv class=\"rescol-wrapper with-borders\"\u003E";
;pug_debug_line = 2;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-header-wrapper\"\u003E\u003C\u002Fdiv\u003E";
;pug_debug_line = 3;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n  \u003Cdiv class=\"rescol-content-wrapper\"\u003E";
;pug_debug_line = 4;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n    \u003Ctable\u003E";
;pug_debug_line = 5;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n      \u003Cthead\u003E";
;pug_debug_line = 6;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 7;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "Role name\u003C\u002Fth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 8;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "List of roles\u003C\u002Fth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E";
;pug_debug_line = 9;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "Member of\u003C\u002Fth\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Cth style=\"max-width: 250px\"\u003E";
;pug_debug_line = 10;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "Owned Databases\u003C\u002Fth\u003E";
;pug_debug_line = 11;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Cth\u003E\u003C\u002Fth\u003E\n        \u003C\u002Ftr\u003E\n      \u003C\u002Fthead\u003E";
;pug_debug_line = 12;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n      \u003Ctbody\u003E";
;pug_debug_line = 13;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
// iterate rows
;(function(){
  var $$obj = rows;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var user = $$obj[pug_index0];
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
if (currentUser == user.rolname) {
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = user.rolname) ? "" : pug_interp)) + "\u003C\u002Fstrong\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Csmall\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "(current user)\u003C\u002Fsmall\u003E";
}
else {
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = user.rolname) ? "" : pug_interp));
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Ctd style=\"max-width: 180px\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = user.roles.join(', ')) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Ctd class=\"memberof-value\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = user.memberof) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Ctd style=\"max-width: 250px\"\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = user.owned_dbs) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "editUser('" + user.rolname + "')", true, false)) + "\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "Edit\u003C\u002Fa\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = " ") ? "" : pug_interp));
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "deleteUser('" + user.rolname + "')", true, false)) + "\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = " ") ? "" : pug_interp));
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "getGrants('" + user.rolname + "')", true, false)) + "\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "Grants\u003C\u002Fa\u003E\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var user = $$obj[pug_index0];
;pug_debug_line = 14;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n        \u003Ctr\u003E";
;pug_debug_line = 15;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 16;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
if (currentUser == user.rolname) {
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Cstrong\u003E";
;pug_debug_line = 17;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = user.rolname) ? "" : pug_interp)) + "\u003C\u002Fstrong\u003E";
;pug_debug_line = 18;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Cbr\u002F\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Csmall\u003E";
;pug_debug_line = 19;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "(current user)\u003C\u002Fsmall\u003E";
}
else {
;pug_debug_line = 21;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = user.rolname) ? "" : pug_interp));
}
pug_html = pug_html + "\n          \u003C\u002Ftd\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Ctd style=\"max-width: 180px\"\u003E";
;pug_debug_line = 22;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = user.roles.join(', ')) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Ctd class=\"memberof-value\"\u003E";
;pug_debug_line = 23;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = user.memberof) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Ctd style=\"max-width: 250px\"\u003E";
;pug_debug_line = 24;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = user.owned_dbs) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E";
;pug_debug_line = 25;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n          \u003Ctd\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "editUser('" + user.rolname + "')", true, false)) + "\u003E";
;pug_debug_line = 26;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "Edit\u003C\u002Fa\u003E";
;pug_debug_line = 27;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = " ") ? "" : pug_interp));
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "deleteUser('" + user.rolname + "')", true, false)) + "\u003E";
;pug_debug_line = 28;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "Delete\u003C\u002Fa\u003E";
;pug_debug_line = 29;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + (pug.escape(null == (pug_interp = " ") ? "" : pug_interp));
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\u003Ca" + (pug.attr("exec", "getGrants('" + user.rolname + "')", true, false)) + "\u003E";
;pug_debug_line = 30;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "Grants\u003C\u002Fa\u003E\n          \u003C\u002Ftd\u003E\n        \u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\n      \u003C\u002Ftbody\u003E\n    \u003C\u002Ftable\u003E\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E";
;pug_debug_line = 32;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n\u003Cfooter\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n  \u003Cbutton class=\"native-look createUserBtn\" exec=\"newUserDialog\"\u003E";
;pug_debug_line = 33;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "Create new user\u003C\u002Fbutton\u003E";
;pug_debug_line = 34;pug_debug_filename = "\u002FUsers\u002Fpavel\u002FSites\u002Fpostbird\u002Fviews\u002Fusers_tab.jade";
pug_html = pug_html + "\n  \u003C!--button.native-look.createRoleBtn(exec=\"newRole\") Create new role--\u003E\n\u003C\u002Ffooter\u003E";
    }.call(this, "currentUser" in locals_for_with ?
        locals_for_with.currentUser :
        typeof currentUser !== 'undefined' ? currentUser : undefined, "rows" in locals_for_with ?
        locals_for_with.rows :
        typeof rows !== 'undefined' ? rows : undefined));
    ;} catch (err) {pug.rethrow(err, pug_debug_filename, pug_debug_line, pug_debug_sources[pug_debug_filename]);};return pug_html;};
exports["users_tab"].content = ".rescol-wrapper.with-borders\n  .rescol-header-wrapper\n  .rescol-content-wrapper\n    table\n      thead\n        tr\n          th Role name\n          th List of roles\n          th Member of\n          th(style=\"max-width: 250px\") Owned Databases\n          th\n      tbody\n        each user in rows\n          tr\n            td\n              if currentUser == user.rolname\n                strong= user.rolname\n                br\n                small (current user)\n              else\n                = user.rolname\n            td(style=\"max-width: 180px\")= user.roles.join(', ')\n            td.memberof-value= user.memberof\n            td(style=\"max-width: 250px\")= user.owned_dbs\n            td\n              a(exec=\"editUser('\" + user.rolname + \"')\") Edit\n              = \" \"\n              a(exec=\"deleteUser('\" + user.rolname + \"')\") Delete\n              = \" \"\n              a(exec=\"getGrants('\" + user.rolname + \"')\") Grants\n\nfooter\n  button.native-look.createUserBtn(exec=\"newUserDialog\") Create new user\n  //button.native-look.createRoleBtn(exec=\"newRole\") Create new role";
