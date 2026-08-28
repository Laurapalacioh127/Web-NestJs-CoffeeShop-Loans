//AppModule es el módulo raíz. 
// Al importar OrdersModule, la aplicación puede descubrir la nueva funcionalidad.
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { OrdersModule } from './orders/orders.module.js';
import { LoansModule } from './loans/loans.module.js';

@Module({
  imports: [OrdersModule, LoansModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
