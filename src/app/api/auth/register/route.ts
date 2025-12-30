import connectDB from "@/lib/db";
import User from "@/models/user.model";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();
    await connectDB();
    const exitsUser = await User.findOne({ email });

    if (exitsUser) {
      return NextResponse.json(
        {
          message: "Email already exits",
          success: false,
        },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        {
          message: "Passoword must be at least 6 characters",
        },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: `Register error ${error}`,
      },
      { status: 500 }
    );
  }
}

// Flow - name, email, password
// email - check exits or not
// Password - validation
// Password - Bcrypt  hash(frontendPassword, round(10))
// User Create

// return NextResponse.json(
//       {
//         data: user,
//       },
//       { status: 200 }
//     );

// {
//   "data": {
//     "name": "Ankit",
//     "email": "ankitgupta@gmail.com",
//     "password": "$2b$10$n7iuUlmvui84CUAtEEsGxebICNgcC4FlZS.ACfN9BtlxNxiXiCj8i",
//     "role": "user",
//     "_id": "69541574c40e97efd35b63e2",
//     "createdAt": "2025-12-30T18:09:56.327Z",
//     "updatedAt": "2025-12-30T18:09:56.327Z",
//     "__v": 0
//   }
// }
