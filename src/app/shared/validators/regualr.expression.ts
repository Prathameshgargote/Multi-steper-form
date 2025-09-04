// export class CustomRegex {
//   public static password =
//     '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-zd$@$!%*?&].{7,}$';
//   public static onlyText = '[a-zA-Z]*';
//   public static username = '^[a-zA-Z0-9 ]*$';
//   public static email = '^[a-zA-Z0-9.-]+@[a-zA-Z0-9-.]+\\.[a-zA-Z]{2,100}$';
//   public static EmpId: '^[A-Z][0-9]{3}$';
//   public static phone: '^[6-9]d{9}$';
//   public static updateEmail =
//     '/^(([^<>()[]\\.,;:s@"]+(.[^<>()[]\\.,;:s@"]+)*)|(".+"))@(([[0-9]{1,3}.[0-9]{1,3}.[0-9]{1,3}.[0-9]{1,3}])|(([a-zA-Z-0-9]+.)+[a-zA-Z]{2,9}))$/';
// }


export class CustomRegex {
  public static password =
    '^(?=.[a-z])(?=.[A-Z])(?=.[0-9])(?=.[$@$!%?&])[A-Za-zd$@$!%?&].{7,}$';
  public static onlyText = '[a-zA-Z]*';
  public static onlyNumber = '^[0-9]{10}$';
  public static username = '^[a-zA-Z ]*$';
  public static Pancard='^[A-Z]{5}[0-9]{4}[A-Z]{1}$'
  public static Adhar='^[2-9]{1}[0-9]{11}$'
  public static phone: '^[6-9]d{9}$';
  public static email = '^[a-zA-Z0-9.-]+@[a-zA-Z0-9-.]+\\.[a-zA-Z]{2,100}$';
  public static updateEmail =
    '/^(([^<>()[]\\.,;:s@"]+(.[^<>()[]\\.,;:s@"]+)*)|(".+"))@(([[0-9]{1,3}.[0-9]{1,3}.[0-9]{1,3}.[0-9]{1,3}])|(([a-zA-Z-0-9]+.)+[a-zA-Z]{2,9}))$/';
}