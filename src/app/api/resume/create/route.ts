import { getCurrentUser } from "@/lib/getCurrentUser";
import { connectDB } from "@/lib/mongodb";
import ResumeModel from "@/models/Resume.model";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        await connectDB();
        const userId = await getCurrentUser();

        const newResume = await ResumeModel.create({
            userId: userId,
            title: "",
            summary: "",
            personalInfo: {},
            workExperiences: [],
            projects: [],
            skills: [],
            education: [],
            certifications: [],
        });

        return NextResponse.json<ApiResponse>({
            success: true,
            message: "Resume created successfully",
            data: newResume,
        },{ status: 201 });

    } catch (error) {
        console.error("Error creating resume:", error);
        return NextResponse.json<ApiResponse>({
            success: false,
            message: "Failed to create resume",
        }, { status: 500 });
    }
}
