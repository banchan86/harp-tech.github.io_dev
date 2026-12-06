/**
 * Adds a note below the title of every page that sets the `_notice` metadata,
 * for pages whose source cannot be edited here. The text is set for each page
 * in the `fileMetadata` section of docfx.json and can contain HTML.
 */
exports.postTransform = function (model) {
  if (model._notice && model.conceptual) {
    var notice = '\n<div class="NOTE">\n<h5>Note</h5>\n<p>' + model._notice + '</p>\n</div>';
    var titleEnd = model.conceptual.indexOf('</h1>');
    if (titleEnd < 0) {
      model.conceptual = notice + model.conceptual;
    } else {
      titleEnd += '</h1>'.length;
      model.conceptual = model.conceptual.slice(0, titleEnd) + notice + model.conceptual.slice(titleEnd);
    }
  }
  return model;
}
