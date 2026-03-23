<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Message Reply</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4; line-height: 1.6;">
    <!-- Email Container -->
    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; box-shadow: 0 2px 10px rgba(0,0,0,0.1); overflow: hidden;">
        
        <!-- Header -->
        <div style="background-color: #006811; padding: 30px 30px 20px; text-align: center; color: white;">
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e9/Department_of_Agriculture_of_the_Philippines.svg" alt="" style="width: 6rem; height: 6rem;">
            <h1 style="margin: 0; font-size: 24px; font-weight: 600; letter-spacing: -0.5px;">Department Of Agriculture Zamboanga City</h1>
        </div>

        <!-- Content -->
        <div style="padding: 40px 30px;">
            <!-- Greeting -->
             <p style="margin: 0 0 20px 0; color: #555; font-size: 16px;">
                    {{ $date_time }}
                </p>
            <div style="margin-bottom: 30px;">
                <h2 style="margin: 0 0 10px 0; font-size: 22px; color: #333; font-weight: 500;">Hi {{ $name }},</h2>
            </div>

            <!-- Main Message -->
            <div style="background-color: #f8f9fa; border-left: 4px solid #008800; padding: 25px; margin-bottom: 30px; border-radius: 0 6px 6px 0;">
                <p style="margin: 0 0 20px 0; color: #555; font-size: 16px;">
                    Thank you for your message! I've reviewed your inquiry and here's my response:
                </p>
                
                <div style="margin-bottom: 20px;">
                    <p style="margin: 0 0 15px 0; font-size: 15px; color: #333; line-height: 1.7;">
                        <strong>Your question:</strong><br> {{ $client_message }}<br><br>
                        <strong>Response:</strong><br> {{ $reply }}
                    </p>
                </div>

                <p style="margin: 0 0 20px 0; color: #555; font-size: 16px;">
                    Please let me know if you need any additional information or have further questions.
                </p>
            </div>
        </div>

        <div style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #e9ecef;">
            <div style="font-size: 12px; color: #868e96;">
                <p style="margin: 0; opacity: 0.7;">&copy; Department of Agriculture Region IX (Zamboanga City). All rights reserved.</p>
            </div>
        </div>
    </div>
</body>
</html>