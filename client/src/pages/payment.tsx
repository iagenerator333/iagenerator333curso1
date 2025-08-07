import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Upload, Check, AlertCircle } from 'lucide-react';
import { useBCVRate } from '@/lib/bcvRate';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';

interface PaymentMethod {
  id: string;
  name: string;
  icon: React.ReactNode;
  details: string;
  instructions: string[];
}

export default function PaymentPage() {
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [courseId, setCourseId] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const { formatPrice } = useBCVRate();
  const { toast } = useToast();

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'pago-movil-venezuela',
      name: 'Pago Móvil - Banco de Venezuela',
      icon: <Smartphone className="w-6 h-6" />,
      details: 'Banco: 0102 | C.I: 17743544 | Teléfono: 04149225487',
      instructions: [
        'Realiza la transferencia por el monto exacto del curso',
        'Toma captura del comprobante',
        'Sube la imagen del comprobante aquí',
        'Recibirás acceso en máximo 24 horas'
      ]
    },
    {
      id: 'pago-movil-tesoro',
      name: 'Pago Móvil - Banco del Tesoro',
      icon: <Smartphone className="w-6 h-6" />,
      details: 'Banco: 0163 | C.I: 17743544 | Teléfono: 04149225487',
      instructions: [
        'Realiza la transferencia por el monto exacto del curso',
        'Toma captura del comprobante',
        'Sube la imagen del comprobante aquí',
        'Recibirás acceso en máximo 24 horas'
      ]
    },
    {
      id: 'binance',
      name: 'Binance Pay',
      icon: <CreditCard className="w-6 h-6" />,
      details: 'ID: iagenerator333 | Email: iagenerator333@gmail.com',
      instructions: [
        'Envía el pago en USDT por el valor del curso',
        'Usa la red TRC20 para menores comisiones',
        'Toma captura del comprobante de envío',
        'Sube la imagen del comprobante aquí'
      ]
    },
    {
      id: 'airtm',
      name: 'AirTM',
      icon: <CreditCard className="w-6 h-6" />,
      details: 'Usuario: @iagenerator333',
      instructions: [
        'Envía el pago en USD por el valor del curso',
        'Usa el usuario @iagenerator333',
        'Toma captura del comprobante',
        'Sube la imagen del comprobante aquí'
      ]
    }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMethod || !uploadedFile || !email || !courseId) {
      toast({
        title: 'Error',
        description: 'Por favor completa todos los campos requeridos',
        variant: 'destructive',
      });
      return;
    }
    
    // Here you would handle the form submission
    console.log({
      paymentMethod: selectedMethod,
      file: uploadedFile,
      email,
      courseId,
      message
    });
    
    toast({
      title: '¡Comprobante enviado!',
      description: 'Te contactaremos pronto para activar tu curso.',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navigation />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
              Métodos de Pago
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
              Elige tu método de pago preferido y sube tu comprobante para activar tu curso
            </p>
            <div className="flex justify-center mb-6">
              <div className="text-center p-4 bg-white rounded-lg shadow-md border">
                <div className="text-2xl font-bold text-blue-600">
                  {formatPrice(20).formatted}
                </div>
                <div className="text-gray-500 text-sm">~$20 USD</div>
              </div>
            </div>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {/* Payment Methods */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-12"
            >
              <h2 className="text-xl font-semibold text-gray-700 mb-6 text-left">Selecciona tu método de pago</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`bg-white border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                      selectedMethod === method.id
                        ? 'border-blue-500 ring-2 ring-blue-200 shadow-md'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-md ${
                        selectedMethod === method.id
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {method.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm">{method.name}</h3>
                        <p className="text-gray-600 text-xs mt-1">{method.details}</p>
                      </div>
                      {selectedMethod === method.id && (
                        <div className="flex-shrink-0">
                          <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Instructions */}
            {selectedMethod && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="text-gray-900 font-semibold mb-3 text-sm">Instrucciones de Pago</h3>
                  <ul className="space-y-2">
                    {paymentMethods.find(m => m.id === selectedMethod)?.instructions.map((instruction, index) => (
                      <li key={index} className="text-gray-700 flex items-start space-x-2 text-sm">
                        <span className="text-blue-600 font-bold text-xs">{index + 1}.</span>
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Upload Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Card className="shadow-md">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-6">Enviar Comprobante</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="tu@email.com"
                          required
                        />
                      </div>

                      <div>
                        <label className="block font-medium text-gray-700 mb-2">
                          Curso a Comprar *
                        </label>
                        <Select value={courseId} onValueChange={setCourseId} required>
                           <SelectTrigger>
                              <SelectValue placeholder="Selecciona un curso"/>
                           </SelectTrigger>
                           <SelectContent>
                              <SelectItem value="curso-completo-ia">Curso Completo de IA - {formatPrice(20).formatted}</SelectItem>
                           </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-medium text-gray-700 mb-2">
                        Subir Comprobante *
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="file-upload"
                          required
                        />
                        <label htmlFor="file-upload" className="cursor-pointer">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                          {uploadedFile ? (
                            <div>
                              <p className="text-green-600 font-semibold mb-1 text-sm">
                                ✓ Archivo subido: {uploadedFile.name}
                              </p>
                              <p className="text-gray-600 text-xs">
                                Haz clic para cambiar el archivo
                              </p>
                            </div>
                          ) : (
                            <div>
                              <p className="text-gray-700 font-medium mb-1 text-sm">
                                Haz clic para subir tu comprobante
                              </p>
                              <p className="text-gray-500 text-xs">
                                PNG, JPG hasta 10MB
                              </p>
                            </div>
                          )}
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block font-medium text-gray-700 mb-2">
                        Mensaje Adicional (Opcional)
                      </label>
                      <Textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={4}
                        placeholder="Cualquier información adicional sobre tu pago..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white transition-all font-semibold py-3"
                    >
                      Enviar Comprobante
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Important Notes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12"
            >
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-blue-800 font-semibold mb-3 text-sm flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>Notas Importantes</span>
                </h3>
                <ul className="text-gray-700 space-y-1 text-xs">
                  <li>• Los pagos se procesan manualmente en un máximo de 24 horas</li>
                  <li>• Asegúrate de enviar el monto exacto del curso: {formatPrice(20).formatted}</li>
                  <li>• El comprobante debe ser legible y mostrar todos los datos</li>
                  <li>• Te contactaremos al email proporcionado para confirmar el acceso</li>
                  <li>• Si tienes dudas, escríbenos a WhatsApp: +58 04149225487</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}