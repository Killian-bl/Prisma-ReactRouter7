import { type LoaderFunctionArgs, type ActionFunctionArgs } from "@remix-run/node";
import { prisma } from "../db.server";
import { Form, useLoaderData } from "react-router";

// --- Loader
export async function loader({ request }: LoaderFunctionArgs) {
    const users = await prisma.user.findMany();

    return new Response(JSON.stringify({ users }), {
        headers: { "Content-Type": "application/json" },
    });
}

// --- Action
export async function action({ request }: ActionFunctionArgs) {
    const formData = await request.formData();
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    await prisma.user.create({ data: { name, email } });

    return new Response(null, {
        status: 302,
        headers: { Location: "/users" },
    });
}

// --- Composant React
export default function UsersPage() {
    const data = useLoaderData() as { users: { id: number; name: string; email: string }[] };
    const users = data.users;

    return (
        <div className="max-w-lg mx-auto p-4 font-sans">
            <h1 className="text-2xl font-bold text-center mb-4">Liste des utilisateurs</h1>
            <ul className="border rounded-md divide-y divide-gray-200">
                {users.map((u) => (
                    <li key={u.id} className="p-2">{u.name} ({u.email})</li>
                ))}
            </ul>

            <h2 className="text-xl font-semibold mt-6">Ajouter un utilisateur</h2>
            <Form method="post" className="flex flex-col gap-2 mt-2">
                <input
                    className="border p-2 rounded"
                    type="text"
                    name="name"
                    placeholder="Nom"
                    required
                />
                <input
                    className="border p-2 rounded"
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                />
                <button
                    className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                    type="submit"
                >
                    Ajouter
                </button>
            </Form>
        </div>
    );
}
