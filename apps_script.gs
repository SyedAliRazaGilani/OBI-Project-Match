// Bound to Google Sheet "Responses" and deployed as Web app (Anyone).
// Web app URL is already pasted into obi_prototyp.html as ENDPOINT.

var COLS = ['timestamp', 'client_time', 'aisle', 'session', 'seconds',
  'q_loc', 'q_why', 'q_conn', 'q_conn2', 'q_valve', 'q_holes', 'q_height', 'q_tools', 'q_dish',
  'items_needed', 'items_maybe', 'trust', 'sure', 'feedback', 'path', 'back_clicks'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName('Responses') || ss.getSheetByName('Sheet1') || ss.insertSheet('Responses');
    if (sh.getLastRow() === 0) sh.appendRow(COLS);
    sh.appendRow(COLS.map(function (c) {
      return c === 'timestamp' ? new Date() : (d[c] === undefined ? '' : d[c]);
    }));
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
