import { supabase } from "../libs/supabase.js";

export const addBook = async (form) => {
    try {
        const { data, error } = await supabase
            .from('bookings')
            .insert([
                {
                    experience_id: form.experience_id,
                    travel_date: form.travel_date,
                    number_of_people: form.number_of_people,
                    package_type: form.package_type ?? null,
                    additional_comments: form.additional_comments ?? null,
                    total_price: form.total_price,
                    currency: form.currency,
                    payment_method: form.payment_method ?? null,
                    payment_confirmation: form.payment_confirmation ?? null,
                    fullname: form.fullname,
                }
            ])
            .select()
            .single();

        if (error) throw new Error(error.nessage);

            return data;
        
    } catch (error) {
        console.error("Failed to insert bookings: ", error);
        throw error;
    }
}