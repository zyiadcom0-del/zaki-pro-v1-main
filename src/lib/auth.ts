
import { supabase } from "@/integrations/supabase/client";

/**
 * Handles user registration and ensures a profile is created in the database.
 */
export const registerUser = async (email: string, password: string, fullName: string) => {
    try {
        // 1. Sign up user with Supabase Auth
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                }
            }
        });

        if (authError) throw authError;

        if (authData.user) {
            // 2. Add profile to profiles table manually as a fallback
            const { error: profileError } = await supabase
                .from('profiles')
                .upsert({
                    id: authData.user.id,
                    full_name: fullName,
                    role: 'user'
                }, { onConflict: 'id' });

            if (profileError && profileError.code !== '23505') {
                console.error("Profile creation error:", profileError);
            }

            const needsVerification = !authData.session;

            return {
                success: true,
                user: authData.user,
                session: authData.session,
                needsVerification
            };
        }

        return { success: false, error: { message: "Unknown error during registration" } };
    } catch (error: any) {
        console.error("Registration error:", error);
        return { success: false, error };
    }
};

/**
 * Verifies the user's email using an OTP code sent to their email.
 */
export const verifyEmailToken = async (email: string, token: string) => {
    try {
        const { data, error } = await supabase.auth.verifyOtp({
            email,
            token,
            type: 'signup'
        });

        if (error) throw error;

        return { success: true, data };
    } catch (error: any) {
        console.error("Verification error:", error);
        return { success: false, error };
    }
};

/**
 * Resends the verification code to the user's email.
 */
export const resendVerificationCode = async (email: string) => {
    try {
        const { error } = await supabase.auth.resend({
            type: 'signup',
            email: email
        });

        if (error) throw error;

        return { success: true };
    } catch (error: any) {
        console.error("Resend error:", error);
        return { success: false, error };
    }
};

/**
 * Fetches the current user's profile data.
 */
export const getUserProfile = async (userId: string) => {
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

    return { data, error };
};
