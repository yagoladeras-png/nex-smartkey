export async function POST(req: Request) {
  try {
    const datos = await req.json();

const url =
  "https://script.google.com/macros/s/AKfycbyYV57u3_lHNTN9wUhU-hObWHRa58atvEhRcvmikIng4QtqqYVLT03EZP2tw8IieD6F/exec" +
  `?objeto=${encodeURIComponent(datos.objeto)}` +
  `&precio=${encodeURIComponent(datos.precio)}` +
  `&idea=${encodeURIComponent(datos.idea)}` +
  `&email=${encodeURIComponent(datos.email)}`;

    console.log(url);
      const respuesta = await fetch(url, {
    method: "GET",
        });

     const texto = await respuesta.text();
        return new Response(texto, {
      status: 200,
      headers: {
        "Content-Type": "text/plain",
      },
    });
  } catch (error) {
    console.error(error);

    return new Response("Error", {
      status: 500,
    });
  }
}