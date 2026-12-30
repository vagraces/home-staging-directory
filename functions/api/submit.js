export async function onRequestPost(context) {
  try {
    const formData = await context.request.formData();

    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const company = formData.get('company') || '';
    const city = formData.get('city') || '';
    const phone = formData.get('phone') || '';
    const website = formData.get('website') || '';
    const message = formData.get('message') || '';

    // Simple validation
    if (!name || !email || !company) {
      return new Response('Missing required fields', { status: 400 });
    }

    await context.env.DB.prepare(
      `INSERT INTO submissions (name, email, company, city, phone, website, message)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(name, email, company, city, phone, website, message)
      .run();

    // Redirect to a thank-you page or back with success
    return Response.redirect(new URL('/add-your-company?success=1', context.request.url), 302);
  } catch (err) {
    console.error(err);
    return new Response('Error saving submission', { status: 500 });
  }
}
