import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";

const Page = async () => {
  const users = await prisma.user.findMany();
  return (
    <div>
      <h1>Page nike</h1>
      <Button>Click me</Button>
      <pre>{JSON.stringify(users, null, 2)}</pre>   
    </div>
  )
}

export default Page;