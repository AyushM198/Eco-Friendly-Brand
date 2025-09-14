import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { Phone, Mail, MapPin, ChevronRight, Calculator, Calendar } from "lucide-react";

export function CTA() {
  return (
    <section className="py-16 md:py-24 relative bg-cover bg-center bg-no-repeat" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1622233930267-c25c5863bc87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwZ3JlZW4lMjBuYXR1cmUlMjB0ZXh0dXJlJTIwc3VidGxlfGVufDF8fHx8MTc1NzgzNDIzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`}}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-white">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl">
                Ready to Start Saving?
              </h2>
              <p className="text-lg text-green-100">
                Get a free personalized quote and see how much you could save with EcoBreeze. 
                Our certified technicians will assess your home and provide a custom solution.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calculator className="h-5 w-5 text-green-200" />
                <span className="text-green-100">Free energy savings calculation</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-green-200" />
                <span className="text-green-100">No-obligation consultation</span>
              </div>
              <div className="flex items-center space-x-3">
                <ChevronRight className="h-5 w-5 text-green-200" />
                <span className="text-green-100">Same-day installation available</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl mb-4">Limited Time Offer</h3>
              <div className="text-3xl font-medium mb-2">$2,500 Federal Tax Credit</div>
              <div className="text-green-100">+ $500 Local Rebate Available</div>
            </div>
          </div>

          <Card className="border-0 shadow-xl">
            <CardContent className="p-8 space-y-6">
              <div className="text-center space-y-2">
                <h3 className="text-2xl text-foreground">Get Your Free Quote</h3>
                <p className="text-muted-foreground">Fill out the form below and we'll contact you within 24 hours</p>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="First Name" />
                  <Input placeholder="Last Name" />
                </div>
                <Input placeholder="Email Address" type="email" />
                <Input placeholder="Phone Number" type="tel" />
                <Input placeholder="Home Address" />
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Home Size (sq ft)" />
                  <Input placeholder="Current Monthly Bill" />
                </div>
                
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3">
                  Get Free Quote
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </form>

              <div className="border-t border-border pt-6">
                <div className="text-center space-y-4">
                  <p className="text-sm text-muted-foreground">Or contact us directly:</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm">
                    <div className="flex items-center justify-center space-x-2">
                      <Phone className="h-4 w-4 text-green-600" />
                      <span>(555) 123-4567</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Mail className="h-4 w-4 text-green-600" />
                      <span>info@ecobreeze.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}