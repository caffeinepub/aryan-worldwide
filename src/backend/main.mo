import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // State
  let accessControlState = AccessControl.initState();
  
  // Inquiries stored with auto-incrementing ID
  var nextInquiryId : Nat = 0;
  let inquiries = Map.empty<Nat, Inquiry>();
  
  // User profiles
  let userProfiles = Map.empty<Principal, UserProfile>();

  include MixinAuthorization(accessControlState);

  public type Inquiry = {
    name : Text;
    email : Text;
    company : ?Text;
    message : Text;
  };

  public type UserProfile = {
    name : Text;
  };

  // Contact form submission - accessible to everyone including guests
  public shared func createInquiry(inquiry : Inquiry) : async () {
    // No authorization check - public contact form accessible to all
    let id = nextInquiryId;
    nextInquiryId += 1;
    inquiries.add(id, inquiry);
  };

  // Admin-only function to view all inquiries
  public query ({ caller }) func adminGetAllInquiries() : async [Inquiry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    inquiries.values().toArray();
  };

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };
};
