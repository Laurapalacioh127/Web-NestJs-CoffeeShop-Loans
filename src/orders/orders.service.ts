import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto.js';
import type { Order } from './order.interface.ts';

@Injectable() //@Injectable() prepara la clase para ser administrada por NestJS. 
//Su registro en providers permite que NestJS pueda crearla y entregarla a quien la solicite.
export class OrdersService {
  private orders: Order[] = [
    { id: 1, customer: 'Laura', item: 'Café latte', status: 'pending' },
    { id: 2, customer: 'Mateo', item: 'Sándwich', status: 'ready' },
  ];

  //RESPONSABILIDADES
  findAll(status?: string): Order[] { //lista o filtra los pedidos.
    if (!status) {
      return this.orders;
    }

    return this.orders.filter((order) => order.status === status);
  }

  findOne(id: number): Order { //busca un pedido y lanza un error si no existe.
    const order = this.orders.find((currentOrder) => currentOrder.id === id);

    if (!order) {
      throw new NotFoundException(`Order with id ${id} was not found`); //ERROR
    }

    return order;
  }

  create(createOrderDto: CreateOrderDto): Order { //construye el pedido, asigna sus valores iniciales y lo guarda.
    const newOrder: Order = {
      id: this.orders.length + 1,
      customer: createOrderDto.customer,
      item: createOrderDto.item,
      status: 'pending',
    };

    this.orders.push(newOrder);
    return newOrder;
  }
}
