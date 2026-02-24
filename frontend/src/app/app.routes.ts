import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { LoginComponent } from './pages/login/login';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { ContactsComponent } from './pages/contacts/contacts';
import { DealsComponent } from './pages/deals/deals';
import { AiSalesComponent } from './pages/ai-sales/ai-sales';
import { ReportsComponent } from './pages/reports/reports';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { 
    path: '', 
    canActivate: [authGuard], // This protects all children
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'contacts', component: ContactsComponent },
      { path: 'deals', component: DealsComponent },
      { path: 'ai-sales', component: AiSalesComponent },
      { path: 'reports', component: ReportsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'login' }
];