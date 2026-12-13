import { Injectable } from "@angular/core";
import { ApiService } from "./api.service";
import { RegisterRequest } from "../models";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class ProfileService {
constructor(private api:ApiService) { }
getProfile():Observable<RegisterRequest> {
    return this.api.get<RegisterRequest>(`auth/get-user-by-id`);
  }
updateProfile(profile: any):Observable<RegisterRequest> {
    return this.api.put<RegisterRequest>('/profile', profile);
  }
}