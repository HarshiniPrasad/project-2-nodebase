"use client";
import{zodResolver} from '@hookform/resolvers/zod';
import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import {toast} from "sonner";
import { z } from 'zod';
import {Button} from '@/components/ui/button';
import{Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from '@/components/ui/card';
import{Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from '@/components/ui/form';
import {Input} from '@/components/ui/input';
import {cn} from '@/lib/utils';
import {useRouter} from 'next/navigation';
import { authClient } from '@/lib/auth-client';
const registerSchema = z.object({
  email: z.email("enter a valid email"),
  password: z.string().min(6, "password must be at least 6 characters"),
  confirmPassword: z.string().min(6, "confirm password must be at least 6 characters"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "passwords don't match",
  path: ["confirmPassword"]
});
type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterForm() {
    const route = useRouter();
    const form = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: "",
        }
    });
    const onSubmit = async (values: RegisterFormValues) => {
        await authClient.signUp.email({
            name: values.email,
            email: values.email,
            password: values.password,
            callbackURL: "/"
        }, {
            onSuccess: () => {
                route.push("/");
            },
            onError: (ctx) => {
                toast.error(ctx.error.message);
            },
        });
    };

    const isPending = form.formState.isSubmitting;
    return (
        <div className="flex flex-col gap-6">
        <Card>
            <CardHeader className="text-center">
                <CardTitle>Get Started</CardTitle>
                <CardDescription>
                    Create an account to continue
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid gap-6">
                            <div className="flex flex-col gap-4">
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    type="button"
                                    disabled={isPending}>
                                    continue with github
                                </Button>
                                 <Button
                                    variant="outline"
                                    className="w-full"
                                    type="button"
                                    disabled={isPending}>
                                    continue with google
                                </Button>
                                </div>
                                <div className="grid gap-6">
                                    <FormField
                                        control={form.control}
                                        name="email"    
                                        render={({field}) => (
                                            <FormItem>
                                                <FormLabel>Email</FormLabel>
                                                <FormControl>
                                                    <Input 
                                                    type="email"
                                                    placeholder="your@email.com" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    
                                    <FormField
                                        control={form.control}
                                        name="password"
                                        render={({field}) => (
                                            <FormItem>
                                                <FormLabel>Password</FormLabel>
                                                <FormControl>
                                                    <Input 
                                                    type="password"
                                                    placeholder="••••••••" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="confirmPassword"
                                        render={({field}) => (
                                            <FormItem>
                                                <FormLabel>Password</FormLabel>
                                                <FormControl>
                                                    <Input 
                                                    type="password"
                                                    placeholder="••••••••" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    
                        <Button type="submit" disabled={isPending}>
                            {isPending ? "Creating account..." : "Create Account"}
                            
                        </Button>
                        <div className="text-sm text-center text-muted-foreground">
                            Already have an account? <Link href="/login" className={cn("underline", isPending && "pointer-events-none opacity-50")}>Login</Link>
                        </div>
                        </div>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>

        </div>
    );
}