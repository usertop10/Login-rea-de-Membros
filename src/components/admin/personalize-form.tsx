'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { suggestPersonalizedMessageAction } from '@/app/actions';
import { Loader2, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

const formSchema = z.object({
  digitalProductName: z.string().min(3, { message: 'O nome do produto deve ter pelo menos 3 caracteres.' }),
});

export default function PersonalizeForm() {
  const [suggestion, setSuggestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      digitalProductName: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestion('');
    try {
      const result = await suggestPersonalizedMessageAction(values);
      if (result?.personalizedMessage) {
        setSuggestion(result.personalizedMessage);
      } else {
        toast({
          variant: 'destructive',
          title: 'Erro',
          description: 'Não foi possível gerar a mensagem. Tente novamente.',
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Erro',
        description: 'Ocorreu um erro inesperado. Tente novamente.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(suggestion);
    toast({
      title: "Copiado!",
      description: "A mensagem sugerida foi copiada para a área de transferência.",
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="digitalProductName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome do Produto Digital</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Receitas sem Fogo" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isLoading}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Gerar Mensagem
        </Button>
      </form>

      {suggestion && (
        <div className="mt-6 space-y-2">
          <Label htmlFor="suggestion">Mensagem Sugerida:</Label>
          <Textarea id="suggestion" value={suggestion} readOnly rows={4} className="bg-secondary" />
           <Button variant="outline" size="sm" onClick={handleCopy}>
            <Copy className="mr-2 h-4 w-4" />
            Copiar
          </Button>
        </div>
      )}
    </Form>
  );
}
