import Link from "next/link";
import { PublicNav } from "@/components/sidebar-nav";
import { getSkills } from "@/services/skill";

export default async function HomePage() {
  let skills: { id: number; name: string; category: string }[] = [];
  try {
    skills = await getSkills();
  } catch {
    skills = [];
  }

  return (
    <div>
      <PublicNav />

      <div className="main-content">
        <h1 className="page-title">Welcome to SkillSwap</h1>

        <div className="box">
          <p>
            Teach what you know and learn what you want. Example: swap Guitar
            for Python, Yoga for Photography.
          </p>
          <p style={{ marginTop: "12px" }}>
            <Link href="/auth/register">Register</Link>
            {" | "}
            <Link href="/auth/login">Login</Link>
          </p>
        </div>

        <h2 className="page-title" style={{ fontSize: "20px" }}>
          Skills List
        </h2>

        {skills.length === 0 ? (
          <div className="box">
            <p>No skills yet. Start the API and run seed_data.py</p>
          </div>
        ) : (
          <table className="simple-table">
            <thead>
              <tr>
                <th>Skill Name</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => (
                <tr key={skill.id}>
                  <td>{skill.name}</td>
                  <td>{skill.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
