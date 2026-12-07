// HOSTELHUB GHANA - SUPABASE CONNECTION

const SUPABASE_URL = "https://aowvvrvwkxbcqpioztsp.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_aILobdmvIngqZramlnN9jg_kZmUQYtA";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("HostelHub Ghana connected to Supabase!");
// TEST DATABASE CONNECTION

async function testDatabase() {
    const { data, error } = await window.supabaseClient
        .from("universities")
        .select("name, slug");

    if (error) {
        console.error("Database error:", error);
    } else {
        console.log("Universities retrieved successfully!");
        console.table(data);
    }
}

testDatabase();