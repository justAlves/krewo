import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { isEmail } from "@/lib/utils";
import { auth } from "@/lib/auth";
import { Separator } from "@/components/ui/separator";
import DiscordIcon from "@/icons/DiscordIcon";

export const Route = createFileRoute("/(auth)/login")({
  component: RouteComponent,
});

const loginSchema = z.object({
  credentials: z.string(),
  password: z.string().min(6).max(100),
});

export type TLoginSchema = z.infer<typeof loginSchema>;

function RouteComponent() {
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      credentials: "",
      password: "",
    },
  });

  const handleSubmit = async (data: TLoginSchema) => {
    const isUsername = !isEmail(data.credentials);

    if (isUsername) {
      await auth.signIn.username({
        username: data.credentials,
        password: data.password,
      });
    } else {
      await auth.signIn.email({
        email: data.credentials,
        password: data.password,
      });
    }
  };

  const handleDiscordLogin = async () => {
    await auth.signIn.social({
      provider: "discord",
    });
  };

  return (
    <form
      onSubmit={form.handleSubmit(handleSubmit)}
      className="flex flex-col gap-4"
    >
      <Button
        className="bg-[#5865F2] hover:bg-[#5865F2]/90 text-white"
        type="button"
      >
        <DiscordIcon /> Entrar com Discord
      </Button>
      <div className="flex items-center gap-2">
        <Separator className="max-w-35" />
        <span>ou</span>
        <Separator className="max-w-35" />
      </div>
      <Input
        {...form.register("credentials")}
        placeholder="E-mail ou usuário"
        label="E-mail ou usuário"
      />
      <Input
        {...form.register("password")}
        label="Senha"
        type="password"
        placeholder="Senha"
        isPassword
      />
      <div className="flex justify-end text-sm">
        <Button className="text-foreground" variant="link" type="button">
          Esqueceu sua senha?
        </Button>
      </div>
      <Button type="submit">Entrar</Button>
      <span className="text-center text-foreground text-sm">
        Não possui uma conta?{" "}
        <Button className="p-0 text-primary/90" variant="link">
          Cadastre-se
        </Button>
      </span>
    </form>
  );
}
