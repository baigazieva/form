export async function POST(request: Request) {
    const data = await request.json()
    console.log("Form received:", data)
  
    return Response.json({
      message: "success",
      data: data
    })
  }