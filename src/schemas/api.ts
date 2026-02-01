import { z } from "zod";

// response schema /stations
const WeatherStationSchema = z.object({
  station_id: z.string(),
  latitude: z.number(),
  longitude: z.number(),
  elevation: z.number(),
  station_name: z.string(),
  station_network: z.string(),
  // TODO: Transform/coerce into a UTC +/- time
  timezone: z.string().nullable(),
});

const WeatherStationsResponseSchema = z.array(WeatherStationSchema);

type WeatherStation = z.infer<typeof WeatherStationSchema>;
type WeatherStationsResponse = z.infer<typeof WeatherStationsResponseSchema>;

export { WeatherStationSchema, WeatherStationsResponseSchema };
export type { WeatherStation, WeatherStationsResponse };

// response schema historical_weather?station={station_id}
// seems like pretty much every datapoint can be null
const WeatherPointSchema = z.object({
  timestamp: z.string().transform((val) => new Date(val)),
  temperature: z.number().nullable(), // F
  wind_x: z.number().nullable(), // mph
  wind_y: z.number().nullable(), // mph
  dewpoint: z.number().nullable(), // F
  pressure: z.number().nullable(),
  precip: z.number().nullable(), // inches in the last hour
});

const WeatherDataResponseSchema = z.object({
  points: z.array(WeatherPointSchema),
  points_count: z.number().int(),
  station: z.string(),
  start_date: z.string().transform((val) => new Date(val)),
  end_date: z.string().transform((val) => new Date(val)),
});

type WeatherPoint = z.infer<typeof WeatherPointSchema>;
type WeatherDataResponse = z.infer<typeof WeatherDataResponseSchema>;

export { WeatherPointSchema, WeatherDataResponseSchema };
export type { WeatherPoint, WeatherDataResponse };
