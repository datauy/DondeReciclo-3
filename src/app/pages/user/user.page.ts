import { Component, OnInit } from '@angular/core';
import { SessionService } from 'src/app/services/session.service';  

@Component({
  selector: 'app-user',
  templateUrl: './user.page.html',
  styleUrls: ['./user.page.scss'],
})
export class UserPage implements OnInit {

  constructor(private session: SessionService,) { }

  ngOnInit() {
    this.session.isLoading = false;
    this.session.isLoadingFirst = false;
  }

}
