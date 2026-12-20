export function parseUA(ua) {
  ua = ua || "";

  let dispositivo = "Computador";
  if (/Tablet|iPad/i.test(ua)) dispositivo = "Tablet";
  else if (/Mobi|Android/i.test(ua)) dispositivo = "Celular";

  let so = "Desconhecido";
  if (/Windows/i.test(ua)) so = "Windows";
  else if (/iPhone|iPad|iPod/i.test(ua)) so = "iOS";
  else if (/Mac OS X/i.test(ua)) so = "macOS";
  else if (/Android/i.test(ua)) so = "Android";
  else if (/Linux/i.test(ua)) so = "Linux";

  let navegador = "Desconhecido";
  if (/Edg\//i.test(ua)) navegador = "Edge";
  else if (/OPR\/|Opera/i.test(ua)) navegador = "Opera";
  else if (/Instagram/i.test(ua)) navegador = "Instagram (navegador interno)";
  else if (/FBAN|FBAV/i.test(ua)) navegador = "Facebook (navegador interno)";
  else if (/Chrome\//i.test(ua)) navegador = "Chrome";
  else if (/Firefox\//i.test(ua)) navegador = "Firefox";
  else if (/Safari\//i.test(ua)) navegador = "Safari";

  let marca = "Desconhecida";
  if (so === "iOS" || so === "macOS") marca = "Apple";
  else if (so === "Android") {
    const m = ua.match(/Android\s[\d.]+;\s*([^)]+)\)/i);
    const model = m ? m[1].split(";").pop().trim() : "";
    if (/^SM-|Samsung/i.test(model)) marca = "Samsung";
    else if (/Redmi|POCO|Xiaomi|^Mi\s|^M\d{4}/i.test(model)) marca = "Xiaomi";
    else if (/moto/i.test(model)) marca = "Motorola";
    else if (/Pixel/i.test(model)) marca = "Google";
    else if (/HUAWEI|Honor/i.test(model)) marca = "Huawei";
    else if (/ASUS/i.test(model)) marca = "Asus";
    else if (/OPPO|CPH/i.test(model)) marca = "Oppo";
    else if (/vivo/i.test(model)) marca = "Vivo";
    else if (/Infinix/i.test(model)) marca = "Infinix";
    else if (/realme|RMX/i.test(model)) marca = "Realme";
    else if (/^LG-/i.test(model)) marca = "LG";
    else if (model) marca = model;
  }

  return { dispositivo, so, navegador, marca };
}
