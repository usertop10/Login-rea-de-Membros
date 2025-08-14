import PersonalizeForm from '@/components/admin/personalize-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPage() {
  return (
    <main className="container mx-auto py-8">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Gerador de Mensagem Personalizada</CardTitle>
            <CardDescription>
              Use a IA para criar uma mensagem de boas-vindas para o seu produto digital.
              Esta mensagem será exibida na página de credenciais de acesso.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PersonalizeForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
