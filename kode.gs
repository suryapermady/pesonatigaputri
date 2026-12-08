
const SHEET_NAME = "Data Pesanan";

function doGet() {
  return ContentService
    .createTextOutput("Server Kasir Mie Bakso Pesona Tiga Putri Aktif");
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    // Membuat sheet jika belum tersedia
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // Membuat judul kolom otomatis
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Tanggal",
        "Jam",
        "Nomor Antrean",
        "Nama Pelanggan",
        "Menu",
        "Jumlah",
        "Harga",
        "Total",
        "Metode Pembayaran",
        "Catatan"
      ]);
    }

    const waktu = new Date();
    const tanggal = Utilities.formatDate(
      waktu,
      "Asia/Jakarta",
      "dd/MM/yyyy"
    );

    const jam = Utilities.formatDate(
      waktu,
      "Asia/Jakarta",
      "HH:mm:ss"
    );

    // Menggabungkan seluruh menu pesanan
    const menu = (data.items || []).map(item =>
      item.name
    ).join(", ");

    const jumlah = (data.items || []).map(item =>
      item.quantity
    ).join(", ");

    const harga = (data.items || []).map(item =>
      item.price
    ).join(", ");

    // Menyimpan data ke Spreadsheet
    sheet.appendRow([
      tanggal,
      jam,
      data.antrian || "",
      data.nama || "",
      menu,
      jumlah,
      harga,
      Number(data.total) || 0,
      data.pembayaran || "",
      data.catatan || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({
        status: "success",
        message: "Pesanan berhasil disimpan"
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: "error",
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
