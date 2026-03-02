// Ganti dengan email Anda agar sistem tahu siapa adminnya
const ADMIN_EMAIL = "kurniawannaufal90@gmail.com"; 

function doGet() {
  return HtmlService.createTemplateFromFile('Index')
      .evaluate()
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// Fungsi untuk mengecek apakah user adalah admin
function checkUserRole() {
  var userEmail = Session.getActiveUser().getEmail();
  return userEmail === ADMIN_EMAIL;
}

// Fungsi untuk menyimpan data ke Spreadsheet
function processForm(formData) {
  if (!checkUserRole()) {
    throw new Error("Akses Ditolak: Hanya Admin yang dapat menginput data.");
  }
  
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Sheet1"); // Pastikan nama sheet sesuai
  
  sheet.appendRow([
    formData.konten,
    formData.jenis,
    formData.status,
    formData.tanggal
  ]);
  
  return "Data berhasil disimpan!";
}

// Fungsi untuk mengambil data agar bisa dilihat user lain
function getTableData() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet1");
  return sheet.getDataRange().getDisplayValues();
}
